#!/bin/bash
# Verify a 云打包-produced AskPilot ipa before uploading it to App Store Connect.
# Every check has an expected value; any mismatch makes the script exit 1.
#
#   ./tools/verify-ipa.sh                 # newest ipa in project release dir / Desktop / Downloads / Documents/谷歌下载
#   ./tools/verify-ipa.sh /path/to.ipa    # an explicit file
set -u

APPID="${AP_APPID:-__UNI__8CBDB70}"
APPNAME="${AP_APPNAME:-UNI${APPID#__UNI__}}"
BUNDLE_ID="${AP_BUNDLE_ID:-com.yuchetech.askpilot}"
TEAM_ID="${AP_TEAM_ID:-9TBWWVQQ3L}"
PROFILE_PREFIX="${AP_PROFILE_PREFIX:-AskPilot}"
PRODUCT_IDS="${AP_PRODUCT_IDS-askpilot.briefing.credit,askpilot.pro.weekly,askpilot.pro.yearly}"
LEGAL_URLS="${AP_LEGAL_URLS-https://ykp.yuchetech.com/askpilot/privacy.html,https://ykp.yuchetech.com/askpilot/terms.html,https://ykp.yuchetech.com/askpilot/support.html}"

G="\033[32m"; R="\033[31m"; Y="\033[33m"; C="\033[36m"; B="\033[1m"; Z="\033[0m"

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MANIFEST_PATH="${AP_MANIFEST:-$REPO/manifest.json}"
IPA="${1:-$(ls -t "$REPO"/unpackage/release/ipa/${APPID}_*.ipa "$HOME"/Desktop/${APPID}_*.ipa "$HOME"/Downloads/${APPID}_*.ipa "$HOME"/Documents/谷歌下载/${APPID}_*.ipa 2>/dev/null | head -1)}"
if [ ! -f "$IPA" ]; then
  printf "${R}失败${Z}  找不到 ipa，请传入路径: ./tools/verify-ipa.sh /path/to.ipa\n"
  exit 1
fi
if [ ! -f "$MANIFEST_PATH" ]; then
  printf "${R}失败${Z}  找不到 manifest: %s\n" "$MANIFEST_PATH"
  exit 1
fi

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

if ! ditto -x -k "$IPA" "$WORK" 2>/dev/null; then
  printf "${R}失败${Z}  ipa 解压失败（文件可能不完整）\n"
  exit 1
fi

APP="$WORK/Payload/${APPNAME}.app"
if [ ! -d "$APP" ]; then
  printf "${R}失败${Z}  包里没有 Payload/%s.app\n" "$APPNAME"
  exit 1
fi

printf "${C}PACKAGE${Z}  %s\n" "$IPA"
printf "${C}SIZE${Z}     %s 字节\n\n" "$(stat -f%z "$IPA")"

python3 - "$APP" "$MANIFEST_PATH" "$APPID" "$APPNAME" "$BUNDLE_ID" "$TEAM_ID" "$PROFILE_PREFIX" "$PRODUCT_IDS" "$LEGAL_URLS" <<'PY'
import json, plistlib, re, subprocess, sys

app, manifest_path, appid, appname, bundle_id, team_id, profile_prefix, product_ids_raw, legal_urls_raw = sys.argv[1:10]
G = "\033[32m"; R = "\033[31m"; Y = "\033[33m"; C = "\033[36m"; B = "\033[1m"; D = "\033[2m"; Z = "\033[0m"
results = []

def check(name, expected, actual, ok):
    results.append((name, expected, actual, ok))
    return ok

def sh(args):
    return subprocess.run(args, capture_output=True, text=True).stdout

info = plistlib.load(open(app + "/Info.plist", "rb"))
feature = plistlib.load(open(app + "/PandoraApi.bundle/feature.plist", "rb"))
www = app + "/Pandora/apps/" + appid + "/www"
service = open(www + "/app-service.js", "rb").read().decode("utf-8", "replace")
binary_path = app + "/" + appname
binary = open(binary_path, "rb").read()
src_manifest = json.load(open(manifest_path))

check("Bundle ID", bundle_id, str(info.get("CFBundleIdentifier")),
      info.get("CFBundleIdentifier") == bundle_id)

vc_src = src_manifest.get("versionCode")
vc_ipa = info.get("CFBundleVersion")
check("版本号 = 源码 manifest.versionCode", str(vc_src), str(vc_ipa), str(vc_ipa) == str(vc_src))

vn_src = src_manifest.get("versionName")
vn_ipa = info.get("CFBundleShortVersionString")
check("短版本号 = 源码 manifest.versionName", str(vn_src), str(vn_ipa), str(vn_ipa) == str(vn_src))

check("出口合规 ITSAppUsesNonExemptEncryption", "false",
      str(info.get("ITSAppUsesNonExemptEncryption")),
      info.get("ITSAppUsesNonExemptEncryption") is False)

check("uni统计开关 DCLOUD_UNISTATISTICS", "不存在",
      "存在" if "DCLOUD_UNISTATISTICS" in info else "不存在",
      "DCLOUD_UNISTATISTICS" not in info)

iap = (feature.get("Payment") or {}).get("extend") or {}
check("IAP 通道注册 Payment.extend.appleiap", "PGPlatbyIAP", str(iap.get("appleiap")),
      iap.get("appleiap") == "PGPlatbyIAP")

n_sym = binary.count(b"PGPlatbyIAP")
check("原生 IAP 类符号 PGPlatbyIAP", ">=1", str(n_sym), n_sym >= 1)

n_obj = len(re.findall(r'orderInfo:\{', service))
n_str = len(re.findall(r'orderInfo:"', service))
check("orderInfo 形态 (Object / 字符串)", "Object>=1 且 字符串=0",
      "Object=%d 字符串=%d" % (n_obj, n_str), n_obj >= 1 and n_str == 0)

for label, pat in [
    ("getProvider (取通道)", r'getProvider\('),
    ("requestProduct (向苹果取商品)", r'requestProduct\('),
    ("restoreCompletedTransactions (恢复)", r'restoreCompletedTransactions\('),
    ("finishTransaction (关单)", r'finishTransaction\('),
]:
    n = len(re.findall(pat, service))
    check("IAP 流程 · " + label, ">=1", str(n), n >= 1)

yes = len(re.findall(r'manualFinishTransaction:\s*(?:!0|true)', service))
no = len(re.findall(r'manualFinishTransaction:\s*(?:!1|false)', service))
check("手动关单 manualFinishTransaction", "true>=1 且 false=0",
      "true=%d false=%d" % (yes, no), yes >= 1 and no == 0)

pids = [p for p in product_ids_raw.split(",") if p]
if pids:
    missing_pids = [p for p in pids if p not in service]
    check("产品 ID 均已编入", "%d/%d" % (len(pids), len(pids)),
          str(len(pids) - len(missing_pids)) + "/" + str(len(pids)) + (" 缺 " + ",".join(missing_pids) if missing_pids else ""),
          not missing_pids)

urls = [u for u in legal_urls_raw.split(",") if u]
if urls:
    missing_urls = [u for u in urls if u not in service]
    check("条款/隐私线上 URL 已编入", "%d/%d" % (len(urls), len(urls)),
          str(len(urls) - len(missing_urls)) + "/" + str(len(urls)) + (" 缺 " + ",".join(missing_urls) if missing_urls else ""),
          not missing_urls)

n_tongji = service.count("tongji-collector")
check("uni统计代码残留", "0", str(n_tongji), n_tongji == 0)

car = json.loads(sh(["assetutil", "--info", app + "/Assets.car"]))
sizes = set()
for a in car if isinstance(car, list) else car.get("Assets", []):
    if a.get("Name") == "AppIcon":
        p = a.get("PixelWidth")
        if p:
            sizes.add(p)
check("AppIcon 含 120/180 (防 ITMS-90022)", "120 与 180 都在",
      "有 " + "/".join(str(s) for s in sorted(sizes)),
      120 in sizes and 180 in sizes)
check("AppIcon 含 1024 营销图", "1024", "有" if 1024 in sizes else "无", 1024 in sizes)

sign = sh(["codesign", "-dvvv", binary_path]) + subprocess.run(
    ["codesign", "-dvvv", binary_path], capture_output=True, text=True).stderr
is_dist = ("Apple Distribution" in sign) or ("iPhone Distribution" in sign) or ("iOS Distribution" in sign)
ck_name = next((n for n in ("Apple Distribution", "iPhone Distribution", "iOS Distribution") if n in sign), "")
check("签名证书", "Distribution 证书",
      ck_name if is_dist else "不是 Distribution 证书", is_dist)
check("TeamIdentifier", team_id,
      team_id if team_id in sign else "不匹配", team_id in sign)

prof = plistlib.loads(subprocess.run(
    ["security", "cms", "-D", "-i", app + "/embedded.mobileprovision"],
    capture_output=True).stdout)
ent = prof.get("Entitlements", {})
prof_name = str(prof.get("Name"))
check("描述文件为 %s App Store profile" % profile_prefix, profile_prefix + "*",
      prof_name, prof_name.startswith(profile_prefix))
check("描述文件 application-identifier", team_id + "." + bundle_id,
      str(ent.get("application-identifier")),
      ent.get("application-identifier") == team_id + "." + bundle_id)
check("get-task-allow (App Store 包必须 false)", "False", str(ent.get("get-task-allow")),
      ent.get("get-task-allow") is False)
check("beta-reports-active", "True", str(ent.get("beta-reports-active")),
      ent.get("beta-reports-active") is True)
check("ProvisionedDevices (正式包应为空)", "0",
      str(len(prof.get("ProvisionedDevices") or [])),
      not prof.get("ProvisionedDevices"))

build = sh(["otool", "-l", binary_path])
plat = re.search(r"platform\s+(\d+)", build)
check("构建平台 (2 = iOS 设备)", "2", plat.group(1) if plat else "未找到",
      bool(plat) and plat.group(1) == "2")
archs = sh(["lipo", "-archs", binary_path]).strip()
check("架构", "含 arm64", archs, "arm64" in archs)

bad = 0
total = len(results)
for i, (name, expected, actual, ok) in enumerate(results, 1):
    tag = f"{G}{B} 通过 {Z}" if ok else f"{R}{B} 失败 {Z}"
    detail_color = G if ok else R
    print(f"  {tag} {D}[{i:02d}/{total:02d}]{Z} {name}  {detail_color}[期望 {expected} / 实际 {actual}]{Z}")
    if not ok:
        bad += 1
print()
if bad:
    print(f"{R}{B}失败  {bad}/{total} 项不符，先别上传。{Z}")
    sys.exit(1)
print(f"{G}{B}通过  {total}/{total} 项全部符合，可以跑 altool --validate-app。{Z}")
PY
