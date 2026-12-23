#!/bin/bash
# Run before every HBuilderX cloud package (debug base AND TestFlight/App Store):
#   1) bump versionCode by 1 (every new build needs a fresh CFBundleVersion)
#   2) copy canonical manifest (manifest.canonical.json) to manifest.json, restoring fields that
#      HBuilderX's manifest visual editor drops on save (uniStatistics / infoPlist /
#      capabilities / sdkConfigs / privacyDescription / icons / modules)
# Usage: ./tools/sync-manifest.sh [--no-bump]
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BUMP=1
if [ "${1:-}" = "--no-bump" ]; then BUMP=0; fi
BUMP="$BUMP" python3 - "$ROOT/manifest.canonical.json" "$ROOT/manifest.json" <<'PY'
import json, os, sys

canon, build = sys.argv[1], sys.argv[2]
with open(canon, encoding="utf-8") as f:
    d = json.load(f)

ios = d["app-plus"]["distribute"]["ios"]
modules = d["app-plus"]["modules"]
assert d.get("uniStatistics", {}).get("enable") is False, "uniStatistics.enable must be false"
assert ios.get("infoPlist", {}).get("ITSAppUsesNonExemptEncryption") is False, "ITSAppUsesNonExemptEncryption must be false"
assert ios.get("capabilities", {}).get("inAppPurchase") is True, "inAppPurchase capability must be true"
assert "appleiap" in d["app-plus"]["distribute"].get("sdkConfigs", {}).get("payment", {}), "sdkConfigs.payment.appleiap missing"
for m in ("Payment", "Share"):
    assert m in modules, "module %s missing" % m
assert ios.get("bundleIdentifier") == "com.yuchetech.askpilot", "unexpected bundleIdentifier: %s" % ios.get("bundleIdentifier")
assert d.get("appid") == "__UNI__8CBDB70", "unexpected appid: %s" % d.get("appid")
icons = d["app-plus"]["distribute"].get("icons", {}).get("ios", {})
assert icons.get("appstore") and icons.get("iphone", {}).get("app@2x") and icons.get("iphone", {}).get("app@3x"), "iOS icons missing"

old_vc = d["versionCode"]
assert isinstance(old_vc, int), "versionCode must be a number"
new_vc = old_vc + 1 if os.environ.get("BUMP") == "1" else old_vc
d["versionCode"] = new_vc

text = json.dumps(d, indent=4, ensure_ascii=False) + "\n"
with open(canon, "w", encoding="utf-8") as f:
    f.write(text)
with open(build, "w", encoding="utf-8") as f:
    f.write(text)

print("manifest OK: versionCode %s -> %s | modules=%s | uniStatistics=%s ITSAppUsesNonExemptEncryption=%s inAppPurchase=%s" % (
    old_vc, new_vc, ",".join(k for k in ("Payment", "Share") if k in modules),
    d["uniStatistics"], ios["infoPlist"]["ITSAppUsesNonExemptEncryption"], ios["capabilities"]["inAppPurchase"]))
PY
