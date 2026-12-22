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
import argparse, json, math, os, sys, urllib.request
from datetime import datetime, timedelta, timezone

CACHE = os.environ.get("ASKPILOT_CACHE", os.path.join(os.path.dirname(__file__), "..", "cache"))
os.makedirs(CACHE, exist_ok=True)

def fetch(url, dest=None, headers=None):
    req = urllib.request.Request(url, headers=headers or {"User-Agent": "AskPilot/1.0"})
    with urllib.request.urlopen(req, timeout=60) as r:
        data = r.read()
    if dest:
        with open(dest, "wb") as f:
            f.write(data)
    return data

def parse_points(s):
    return [tuple(float(x) for x in p.split(",")) for p in s.split(";") if p]

# ---------- GFS / Ellrod ----------
def gfs_url(cycle, fh):
    d, hh = cycle.strftime("%Y%m%d"), cycle.strftime("%H")
    return ("https://nomads.ncep.noaa.gov/cgi-bin/filter_gfs_0p25.pl"
            f"?dir=%2Fgfs.{d}%2F{hh}%2Fatmos&file=gfs.t{hh}z.pgrb2.0p25.f{fh:03d}"
            "&var_UGRD=on&var_VGRD=on&var_HGT=on"
            "&lev_200_mb=on&lev_250_mb=on&lev_300_mb=on")

def gfs_file(valid):
    # latest cycle whose forecast hour is in [0,120]; try newest first
    base = valid.replace(minute=0, second=0, microsecond=0)
    base = base.replace(hour=(base.hour // 6) * 6)
    for back in range(0, 36, 6):
        cycle = base - timedelta(hours=back)
        fh = int(round((valid - cycle).total_seconds() / 3600))
        if fh < 0 or fh > 120:
            continue
        name = os.path.join(CACHE, f"gfs_{cycle:%Y%m%d%H}_f{fh:03d}.grib2")
        if os.path.exists(name) and os.path.getsize(name) > 100000:
            return name, cycle, fh
        try:
            data = fetch(gfs_url(cycle, fh))
            if len(data) < 100000:  # NOMADS error page
                continue
            with open(name, "wb") as f:
                f.write(data)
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
                vals = np.array(eccodes.codes_get_values(gid), dtype=float).reshape(nj, ni)
                grids[(var, lev)] = vals
            finally:
                eccodes.codes_release(gid)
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
    dz = bilinear(grids[("gh", 200)], lat, lon) - bilinear(grids[("gh", 300)], lat, lon)
    if dz <= 0:
        dz = 4500.0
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
        cycle = (now - timedelta(hours=back)).replace(minute=0, second=0, microsecond=0)
        fh = int(round((valid - cycle).total_seconds() / 3600))
        if fh < 0 or fh > 18:
            continue
        name = os.path.join(CACHE, f"gtg_{cycle:%Y%m%d%H}_f{fh:03d}.grib2")
        if os.path.exists(name) and os.path.getsize(name) > 100000:
            return name, cycle, fh
        base = (f"https://nomads.ncep.noaa.gov/pub/data/nccf/com/dafs/prod/"
                f"dafs.{cycle:%Y%m%d}/dafs.t{cycle:%H}z.gtg.3km.conus.f{fh:03d}.grib2")
        try:
            idx = fetch(base + ".idx").decode("utf-8", "ignore").splitlines()
        except Exception:
            continue
        recs = []
        for line in idx:
            parts = line.split(":")
            if len(parts) >= 6:
                recs.append((int(parts[1]), parts[3], parts[4]))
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
                                        "Range": f"bytes={off}-{end}"})
        except Exception:
            continue
        if len(data) < 100000:
            continue
        with open(name, "wb") as f:
            f.write(data)
        return name, cycle, fh
    raise RuntimeError("no GTG cycle available")

def run_gtg(valid, points):
    import eccodes, numpy as np
    path, cycle, fh = gtg_file(valid)
    with open(path, "rb") as f:
        gid = eccodes.codes_grib_new_from_file(f)
        vals = np.array(eccodes.codes_get_values(gid), dtype=float)
        lats = np.array(eccodes.codes_get_array(gid, "latitudes"), dtype=float)
        lons = np.array(eccodes.codes_get_array(gid, "longitudes"), dtype=float)
        eccodes.codes_release(gid)
    lons = np.where(lons > 180, lons - 360, lons)
    out = []
    for la, lo in points:
        d2 = (lats - la) ** 2 + ((lons - lo) * math.cos(math.radians(la))) ** 2
        j = int(np.argmin(d2))
        edr = float(vals[j])
        out.append({"edr": None if edr > 9000 else round(edr, 3),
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
    try:
        res = run_gfs(valid, parse_points(a.points)) if a.mode == "gfs" else run_gtg(valid, parse_points(a.points))
        print(json.dumps(res))
    except Exception as e:
        print(json.dumps({"error": str(e)})); sys.exit(1)
