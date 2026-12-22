#!/usr/bin/env python3
"""AskPilot GRIB worker. Called by Node backend; prints one JSON object.

Modes:
  gfs --valid <ISO8601Z> --points lat,lon;lat,lon;...
      NOMADS filter_gfs_0p25 subset (UGRD/VGRD/HGT x 200/250/300 hPa),
      Ellrod TI1 per point. Cache dir: $ASKPILOT_CACHE or ./cache
  gtg --valid <ISO8601Z> --points ...
      NOAA DAFS GTG CONUS: .idx + HTTP byte-range single EDPARM layer
      (~FL350), EDR^(1/3) sampled at points. Never downloads whole file.
"""
import argparse, json, math, os, sys, time, urllib.request
from datetime import datetime, timedelta, timezone

CACHE = os.environ.get("ASKPILOT_CACHE", os.path.join(os.path.dirname(__file__), "..", "cache"))
os.makedirs(CACHE, exist_ok=True)
START = time.monotonic()
BUDGET_S = 100  # Node kills us at 120s; stop retrying well before that
MAX_GFS_BYTES = 32 * 1024 * 1024   # subset is ~5.8MB
MAX_GTG_BYTES = 16 * 1024 * 1024   # single layer ~1.1MB
MAX_IDX_BYTES = 4 * 1024 * 1024

def remaining():
    return BUDGET_S - (time.monotonic() - START)

def fetch(url, headers=None, max_bytes=MAX_GFS_BYTES, expect_range_start=None):
    """Bounded fetch. With expect_range_start, require a 206 whose
    Content-Range starts at that offset — a 200 means the server ignored
    Range and is sending the whole (164MB) file; refuse it."""
    timeout = max(1.0, min(25.0, remaining()))
    req = urllib.request.Request(url, headers=headers or {"User-Agent": "AskPilot/1.0"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        if expect_range_start is not None:
            cr = r.headers.get("Content-Range", "")
            if r.status != 206 or not cr.startswith(f"bytes {expect_range_start}-"):
                raise RuntimeError(f"range not honored: {r.status} {cr!r}")
        data = r.read(max_bytes + 1)
    if len(data) > max_bytes:
        raise RuntimeError("upstream response too large")
    return data

def cache_write(name, data):
    """Atomic publish: concurrent workers never read a partial file, and a
    crash mid-write leaves only a .tmp orphan, not a poisoned cache entry."""
    tmp = f"{name}.{os.getpid()}.tmp"
    with open(tmp, "wb") as f:
        f.write(data)
    os.replace(tmp, name)

def cache_read_ok(name):
    try:
        if os.path.getsize(name) <= 100000:
            return False
        with open(name, "rb") as f:
            return f.read(4) == b"GRIB"
    except OSError:
        return False

def cleanup_cache(max_age_h=48):
    """Bound disk growth: GRIB cache files older than max_age_h are dead
    (cycles/forecast hours move on); .tmp orphans older than 1h too."""
    now = time.time()
    try:
        names = os.listdir(CACHE)
    except OSError:
        return
    for n in names:
        try:
            age_h = (now - os.path.getmtime(os.path.join(CACHE, n))) / 3600
            if (n.endswith(".grib2") and age_h > max_age_h) or \
               (n.endswith(".tmp") and age_h > 1):
                os.remove(os.path.join(CACHE, n))
        except OSError:
            pass

def parse_points(s):
    pts = [tuple(float(x) for x in p.split(",")) for p in s.split(";") if p]
    for la, lo in pts:
        if not (-90 <= la <= 90 and -180 <= lo <= 180):
            raise ValueError(f"point out of range: {la},{lo}")
    return pts

# ---------- GFS / Ellrod ----------
def gfs_url(cycle, fh):
    d, hh = cycle.strftime("%Y%m%d"), cycle.strftime("%H")
    return ("https://nomads.ncep.noaa.gov/cgi-bin/filter_gfs_0p25.pl"
            f"?dir=%2Fgfs.{d}%2F{hh}%2Fatmos&file=gfs.t{hh}z.pgrb2.0p25.f{fh:03d}"
            "&var_UGRD=on&var_VGRD=on&var_HGT=on"
            "&lev_200_mb=on&lev_250_mb=on&lev_300_mb=on")

def gfs_file(valid):
    # Newest cycle that can exist: floor6(valid) for near-term, but never a
    # future cycle — for valid up to ~120h ahead the usable cycle is the
    # latest published one with a large forecast hour. Try newest first,
    # stepping back while fh stays in [0,120] (unpublished cycle -> older).
    base = valid.replace(minute=0, second=0, microsecond=0)
    base = base.replace(hour=(base.hour // 6) * 6)
    now = datetime.now(timezone.utc).replace(minute=0, second=0, microsecond=0)
    now = now.replace(hour=(now.hour // 6) * 6)
    base = min(base, now)
    for back in range(0, 36, 6):
        if remaining() <= 0:
            break
        cycle = base - timedelta(hours=back)
        fh = int(round((valid - cycle).total_seconds() / 3600))
        if fh < 0 or fh > 120:
            continue
        name = os.path.join(CACHE, f"gfs_{cycle:%Y%m%d%H}_f{fh:03d}.grib2")
        if cache_read_ok(name):
            return name, cycle, fh
        try:
            data = fetch(gfs_url(cycle, fh), max_bytes=MAX_GFS_BYTES)
            if len(data) < 100000 or data[:4] != b"GRIB":  # NOMADS error page
                continue
            cache_write(name, data)
            return name, cycle, fh
        except Exception:
            continue
    raise RuntimeError("no GFS cycle available")

def load_gfs(path):
    import eccodes, numpy as np
    grids = {}
    with open(path, "rb") as f:
        while True:
            gid = eccodes.codes_grib_new_from_file(f)
            if gid is None:
                break
            try:
                var = eccodes.codes_get(gid, "shortName")
                lev = eccodes.codes_get(gid, "level")
                ni = eccodes.codes_get(gid, "Ni"); nj = eccodes.codes_get(gid, "Nj")
                # bilinear() assumes the global 0.25deg grid (90N..90S,
                # 0..359.75E). Refuse anything else rather than sample
                # wrong cells silently.
                if (ni, nj) != (1440, 721):
                    raise RuntimeError(f"unexpected GFS grid {ni}x{nj}")
                vals = np.array(eccodes.codes_get_values(gid), dtype=float).reshape(nj, ni)
                grids[(var, lev)] = vals
            finally:
                eccodes.codes_release(gid)
    for var in ("u", "v", "gh"):
        for lev in (200, 250, 300):
            if (var, lev) not in grids:
                raise RuntimeError(f"GFS missing {var}@{lev}")
    return grids

def bilinear(grid, lat, lon):
    nj, ni = grid.shape
    y = (90.0 - lat) / 0.25; x = (lon % 360.0) / 0.25
    y0 = max(0, min(nj - 2, int(math.floor(y)))); x0 = int(math.floor(x)) % ni
    x1 = (x0 + 1) % ni; fy = min(1.0, max(0.0, y - y0)); fx = x - math.floor(x)
    return float((grid[y0, x0] * (1 - fx) + grid[y0, x1] * fx) * (1 - fy)
                 + (grid[y0 + 1, x0] * (1 - fx) + grid[y0 + 1, x1] * fx) * fy)

def ellrod(grids, lat, lon):
    if abs(lat) > 75:  # polar mask: cos(lat)->0 spikes
        return {"ti": None, "wind250kt": None, "masked": True}
    u = {l: bilinear(grids[("u", l)], lat, lon) for l in (200, 250, 300)}
    v = {l: bilinear(grids[("v", l)], lat, lon) for l in (200, 250, 300)}
    gh200 = bilinear(grids[("gh", 200)], lat, lon)
    gh300 = bilinear(grids[("gh", 300)], lat, lon)
    # Missing-value fills (e.g. 9999) must mask the sample, not become
    # extreme shear/deformation. Real cruise winds stay well under 250 m/s.
    if any(abs(x) > 250 for x in list(u.values()) + list(v.values())) or \
       not (8000 < gh200 < 16000 and 6000 < gh300 < 13000):
        return {"ti": None, "wind250kt": None, "masked": True}
    dz = gh200 - gh300
    if dz <= 0:
        dz = 2200.0  # typical 200-300hPa thickness; only on corrupt heights
    vws = math.hypot(u[200] - u[300], v[200] - v[300]) / dz  # 1/s
    d = 0.25  # degrees, finite diff at 250 hPa
    dx = 111320.0 * math.cos(math.radians(lat)) * d
    dy = 110540.0 * d
    dudx = (bilinear(grids[("u", 250)], lat, lon + d) - bilinear(grids[("u", 250)], lat, lon - d)) / (2 * dx)
    dudy = (bilinear(grids[("u", 250)], lat + d, lon) - bilinear(grids[("u", 250)], lat - d, lon)) / (2 * dy)
    dvdx = (bilinear(grids[("v", 250)], lat, lon + d) - bilinear(grids[("v", 250)], lat, lon - d)) / (2 * dx)
    dvdy = (bilinear(grids[("v", 250)], lat + d, lon) - bilinear(grids[("v", 250)], lat - d, lon)) / (2 * dy)
    deformation = math.hypot(dudx - dvdy, dvdx + dudy)
    ti = vws * deformation * 1e7  # 10^-7 s^-2, literature scale
    return {"ti": round(ti, 2), "wind250kt": round(math.hypot(u[250], v[250]) * 1.94384)}

def run_gfs(valid, points):
    path, cycle, fh = gfs_file(valid)
    grids = load_gfs(path)
    return {"source": "GFS Ellrod TI (model estimate)", "cycle": cycle.isoformat(),
            "forecastHour": fh, "points": [ellrod(grids, la, lo) for la, lo in points]}

# ---------- GTG ----------
def gtg_file(valid):
    # hourly cycles; forecast hour 0..18; newest usable first
    now = datetime.now(timezone.utc)
    for back in range(0, 8):
        if remaining() <= 0:
            break
        cycle = (now - timedelta(hours=back)).replace(minute=0, second=0, microsecond=0)
        fh = int(round((valid - cycle).total_seconds() / 3600))
        if fh < 0 or fh > 18:
            continue
        name = os.path.join(CACHE, f"gtg_{cycle:%Y%m%d%H}_f{fh:03d}.grib2")
        if cache_read_ok(name):
            return name, cycle, fh
        base = (f"https://nomads.ncep.noaa.gov/pub/data/nccf/com/dafs/prod/"
                f"dafs.{cycle:%Y%m%d}/dafs.t{cycle:%H}z.gtg.3km.conus.f{fh:03d}.grib2")
        try:
            idx = fetch(base + ".idx", max_bytes=MAX_IDX_BYTES).decode("utf-8", "ignore").splitlines()
        except Exception:
            continue
        recs = []
        for line in idx:
            parts = line.split(":")
            if len(parts) >= 6:
                try:
                    recs.append((int(parts[1]), parts[3], parts[4]))
                except ValueError:
                    continue  # skip malformed idx line, keep usable records
        # EDPARM layer closest to 10668 m (~FL350); idx level like '10668 m above ground'
        cand = []
        for i, (off, var, lev) in enumerate(recs):
            if var == "EDPARM" and "m above" in lev:
                try:
                    cand.append((abs(float(lev.split()[0]) - 10668), i, off))
                except ValueError:
                    pass
        if not cand:
            continue
        cand.sort(); _, i, off = cand[0]
        end = recs[i + 1][0] - 1 if i + 1 < len(recs) else ""
        try:
            data = fetch(base, headers={"User-Agent": "AskPilot/1.0",
                                        "Range": f"bytes={off}-{end}"},
                         max_bytes=MAX_GTG_BYTES, expect_range_start=off)
        except Exception:
            continue
        if len(data) < 100000 or data[:4] != b"GRIB":
            continue
        cache_write(name, data)
        return name, cycle, fh
    raise RuntimeError("no GTG cycle available")

def run_gtg(valid, points):
    import eccodes, numpy as np
    path, cycle, fh = gtg_file(valid)
    with open(path, "rb") as f:
        gid = eccodes.codes_grib_new_from_file(f)
        if gid is None:
            raise RuntimeError("empty GTG GRIB")
        try:
            vals = np.array(eccodes.codes_get_values(gid), dtype=float)
            lats = np.array(eccodes.codes_get_array(gid, "latitudes"), dtype=float)
            lons = np.array(eccodes.codes_get_array(gid, "longitudes"), dtype=float)
        finally:
            eccodes.codes_release(gid)
    lons = np.where(lons > 180, lons - 360, lons)
    out = []
    for la, lo in points:
        d2 = (lats - la) ** 2 + ((lons - lo) * math.cos(math.radians(la))) ** 2
        j = int(np.argmin(d2))
        edr = float(vals[j])
        # EDR^(1/3) physically ~0..1; fills (9999) and negatives are missing
        out.append({"edr": None if not (0 <= edr <= 2) else round(edr, 3),
                    "gridDistDeg": round(float(math.sqrt(d2[j])), 3)})
    return {"source": "NOAA DAFS GTG EDR (official)", "cycle": cycle.isoformat(),
            "forecastHour": fh, "points": out}

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("mode", choices=["gfs", "gtg"])
    ap.add_argument("--valid", required=True)
    ap.add_argument("--points", required=True)
    a = ap.parse_args()
    valid = datetime.fromisoformat(a.valid.replace("Z", "+00:00")).astimezone(timezone.utc)
    cleanup_cache()
    try:
        res = run_gfs(valid, parse_points(a.points)) if a.mode == "gfs" else run_gtg(valid, parse_points(a.points))
        print(json.dumps(res))
    except Exception as e:
        print(json.dumps({"error": str(e)})); sys.exit(1)
