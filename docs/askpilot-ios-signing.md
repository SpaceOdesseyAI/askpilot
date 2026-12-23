# AskPilot iOS 签名、HBuilderX 自定义基座与 TestFlight

> 工程：`lishuo_xiangmu4/` · Bundle ID：`com.yuchetech.askpilot` · DCloud appid：`__UNI__8CBDB70` · 签名材料：`~/Desktop/lishuo_tong/cert_list/askpilot/`

付费墙/IAP 报错例子和跨 App 预检步骤另见[错误合集检查](https://ykp.yuchetech.com/app-docs/ios-build-error-checklist.html)。

本文记录 AskPilot 的签名、调试基座检查和 TestFlight / App Store 打包流程。私钥和 P12 密码不写进文档。

<nav class="article-toc" aria-label="本文目录">
<strong>本文目录</strong>
<ul>
<li>签名与基座：<a href="#key-csr">1 私钥与 CSR</a> · <a href="#apple-files">2 Development 证书与 Profile</a> · <a href="#verify-key">3 校验与导出 P12</a> · <a href="#profile-check">4 检查 Profile</a> · <a href="#p12-check">5 检查证书指纹</a> · <a href="#hbuilderx">6 HBuilderX 基座</a> · <a href="#preflight">7 原生模块与资源</a> · <a href="#backend-status">8 后端状态</a></li>
<li>发布签名：<a href="#dist-cert">9 生成 Distribution 证书与 P12</a> · <a href="#dist-check">10 检查 App Store Profile</a></li>
<li>自定义基座：<a href="#debug-base-commands">11 三条命令</a> · <a href="#debug-base-init">11.1 初始化</a> · <a href="#debug-base-check">11.2 预检</a> · <a href="#debug-base-install">11.3 安装并启动</a></li>
<li>打包 TF：<a href="#testflight">12 打包 TF</a> · <a href="#tf-profile">12.1 发布签名</a> · <a href="#tf-manifest">12.2 同步 manifest</a> · <a href="#tf-cloud-build">12.3 云打包</a> · <a href="#tf-verify-upload">12.4 检查、校验与上传</a></li>
</ul>
</nav>

## 1. 本地私钥与 CSR

AskPilot Development 私钥和 CSR 已在本机生成：

- `askpilot-dev.key`：本机私钥，不上传 Apple、不提交仓库、不放入网站目录。
- `askpilot-dev.certSigningRequest`：提交给 Apple Developer 申请 Apple Development 证书。

## 2. Apple Development 证书与 Profile

Apple Developer → Certificates, Identifiers & Profiles：

1. Certificates → `+` → Apple Development，上传 CSR 并下载证书，保存为 `askpilot-dev.cer`。
2. Profiles → `+` → iOS App Development，选择 `com.yuchetech.askpilot`、该 Development 证书和要安装基座的 iPhone，下载为 `AskPilot_Development.mobileprovision`。

本次 Apple 下载的文件已保存到：

```text
~/Desktop/lishuo_tong/cert_list/askpilot/askpilot-dev.cer
~/Desktop/lishuo_tong/cert_list/askpilot/AskPilot_Development.mobileprovision
```

Profile 实测为 `AskPilot_Development`，App ID 为 `9TBWWVQQ3L.com.yuchetech.askpilot`，`get-task-allow=true`，登记 1 台设备。

## 3. 比较证书与私钥的公钥并导出 P12

```bash
CERT_DIR="$HOME/Desktop/lishuo_tong/cert_list/askpilot"

openssl x509 -inform DER \
  -in "$CERT_DIR/askpilot-dev.cer" -pubkey -noout \
  | openssl pkey -pubin -outform DER | shasum -a 256

openssl pkey -in "$CERT_DIR/askpilot-dev.key" -pubout -outform DER \
  | shasum -a 256
```

两行必须完全一致。本次实测两行都是 `94fd1615b7cb813d2d235db44a0be54613b4250c7a95d14c489918cbce7a7a61`。

```bash
CERT_DIR="$HOME/Desktop/lishuo_tong/cert_list/askpilot"

openssl x509 -inform DER -in "$CERT_DIR/askpilot-dev.cer" \
  -out "$CERT_DIR/askpilot-dev.pem"

openssl pkcs12 -export \
  -inkey "$CERT_DIR/askpilot-dev.key" \
  -in "$CERT_DIR/askpilot-dev.pem" \
  -out "$CERT_DIR/askpilot-dev.p12" \
  -keypbe PBE-SHA1-3DES -certpbe PBE-SHA1-3DES -macalg sha1
```

导出命令提示设置并确认 P12 密码。它是本机设置的密码，不是 Apple 登录时的六位数双重认证码；HBuilderX 选择 P12 时需要输入。不要把密码写进脚本、文档或聊天。

## 4. 检查 Profile 的 App ID 与用途

```bash
CERT_DIR="$HOME/Desktop/lishuo_tong/cert_list/askpilot"
security cms -D -i "$CERT_DIR/AskPilot_Development.mobileprovision" \
  > /tmp/askpilot-profile.plist

plutil -extract Name raw -o - /tmp/askpilot-profile.plist
plutil -extract Entitlements.application-identifier raw -o - /tmp/askpilot-profile.plist
plutil -extract Entitlements.get-task-allow raw -o - /tmp/askpilot-profile.plist
```

预期 Name 为 `AskPilot_Development`，application-identifier 为 `9TBWWVQQ3L.com.yuchetech.askpilot`，Development 为 `true`。

## 5. 检查 Profile 与 P12 是否含同一张证书

先运行第 4 节生成 `/tmp/askpilot-profile.plist`，再执行：

```bash
python3 - <<'PY'
import plistlib
with open('/tmp/askpilot-profile.plist', 'rb') as f:
    profile = plistlib.load(f)
with open('/tmp/askpilot-profile-cert.der', 'wb') as f:
    f.write(profile['DeveloperCertificates'][0])
print('Profile:', profile.get('Name'))
print('App ID:', profile.get('Entitlements', {}).get('application-identifier'))
print('Development:', profile.get('Entitlements', {}).get('get-task-allow'))
print('Registered devices:', len(profile.get('ProvisionedDevices', [])))
PY

openssl x509 -inform DER -in /tmp/askpilot-profile-cert.der \
  -noout -subject -dates -fingerprint -sha1

CERT_DIR="$HOME/Desktop/lishuo_tong/cert_list/askpilot"
openssl pkcs12 -legacy -in "$CERT_DIR/askpilot-dev.p12" \
  -clcerts -nokeys | openssl x509 -noout -subject -dates -fingerprint -sha1
```

读取 P12 时输入前面自设的 P12 导出密码。Profile 和 P12 的 SHA-1 指纹必须完全相同。本次两边均为 `72:E5:0C:55:33:B6:31:DA:13:1B:18:75:F6:14:F1:CD:65:41:6C:73`，证书有效期为 2026-12-22 至 2027-12-22。

## 6. HBuilderX 打 iOS 自定义调试基座

在 HBuilderX 打开 `~/Desktop/lishuo_tong/xiagnmu_list/askpilot/lishuo_xiangmu4/`，然后进入发行 → 原生 App 云打包：

- 平台：iOS。
- 打包类型：自定义调试基座；目标：真机。
- Bundle ID：`com.yuchetech.askpilot`。
- Profile：`AskPilot_Development.mobileprovision`。
- 私钥证书：`askpilot-dev.p12`。
- 私钥证书密码：导出 P12 时设置的密码。
- Profile 当前只登记 1 台设备；要安装到其他手机，需先登记 UDID 并重建 Development Profile。

当前 manifest 的 DCloud appid 是 `__UNI__8CBDB70`。打包前在 HBuilderX 确认这是该工程登记的真实 DCloud appid。基座的签名用途使用 Development Profile；App Store / TestFlight 需另建 App Store Profile，并使用团队 Distribution 证书。

### 6.1 工程初始化与安装自定义基座

初始化、云打包前预检及安装命令见[第 11 节](#debug-base-commands)。

本次首轮实测（2026-12-22）：`install` 找到 18:11 构建的 `unpackage/debug/iOS_debug.ipa`，当时检查器验证了 Bundle ID、版本、Profile、设备、模块声明和隐私/统计配置，并安装成功。但后续发现这份 IPA 早于 manifest 中 `sdkConfigs.payment.appleiap` 层级修正；IPA 内 `PandoraApi.bundle/feature.plist` 的 `Payment.extend` 为空，实际没有注册 Apple IAP 通道。仅检查模块声明不足以证明通道已进入原生包。

现已增强 `ios-custom-base install`：除 manifest 模块外，还检查 IPA 的 `Payment.extend.appleiap == PGPlatbyIAP`。旧 IPA 检查失败；19:27 重新生成的 version 103 IPA 已直接读取 `PandoraApi.bundle/feature.plist`，确认 `Payment.extend.appleiap = PGPlatbyIAP`。后续付费墙仍报价格加载失败，因此新问题在 StoreKit 商品查询阶段。下一步需用 HBuilderX 日志区分商品未返回、价格字段无法解析或 StoreKit 请求失败。

`init` 每个工程首次配置时运行一次即可；`install` 每次新生成了需要安装的自定义基座 IPA 后运行。`install` 不会替代 HBuilderX 云端生成 IPA 的步骤。

### 6.2 每次重新云打包前递增 versionCode

HBuilderX 提示“自定义基座版本和上次版本相同”时，先递增 `versionCode` 再打包，否则设备端可能不会自动替换旧基座。在 AskPilot 工程内运行：

```bash
cd "$HOME/Desktop/lishuo_tong/xiagnmu_list/askpilot/lishuo_xiangmu4"
./tools/sync-manifest.sh
```

脚本读取 `manifest.canonical.json`，校验 Bundle ID、appid、Payment/Share、`appleiap`、图标与合规字段，把 `versionCode` 加一并同步到 `manifest.canonical.json` 和 `manifest.json`。`./tools/sync-manifest.sh --no-bump` 不递增，但仍会重写这两个文件；只读预检用第 11.2 节的 `check`。不能用 MerryCard 或 TonePurge 目录下的旧脚本代替本工程脚本。

如果 HBuilderX 仍显示旧版本，先重新打开/刷新 manifest 再打包。此前生成的 version 103 调试 IPA 已确认包含 Apple IAP 原生通道；这不是 TestFlight 已上传的构建号。

## 7. 打包前核对原生模块与资源

当前 `lishuo_xiangmu4/manifest.json`：

- `Payment` 模块已声明，`sdkConfigs.payment.appleiap` 已配置。
- `Share` 模块已声明，对应 `pages/conclusion/conclusion.vue` 中的 `uni.shareWithSystem`。初次检查时漏了 Share，现已补入 manifest。
- 当前工程没有 `uni.createPushMessage` 或 `plus.push` 调用，因此现有代码不需要 Push 模块。本目录也没有本地提醒实现；若要保留产品需求里的提醒功能，需要补回代码并启用 Push。
- 没有相机/相册调用，因此不需要 Camera / Gallery 模块。
- `uniStatistics.enable=false`、`ITSAppUsesNonExemptEncryption=false`、`idfa=false`，图标有 1024×1024 App Store 图标及 manifest 声明的 iPhone 尺寸。
- 每次生成新 IPA 前运行 `./tools/sync-manifest.sh` 递增 `versionCode`；正式上传前核对 App Store Connect 已用版本。

HBuilderX 的 manifest 可视化编辑器可能会覆盖不认识的字段。修改模块后，以 `manifest.json` 为准；不要在核对后再通过可视化编辑器保存旧配置。基座打出后仍需在登记的 iPhone 上安装并验证启动、分享、IAP 产品加载和恢复购买。

## 8. AskPilot 后端状态

客户端 API_BASE 已指向 `https://ykp.yuchetech.com/askpilot/api`。服务器上的 `/health`、机场搜索和 JFK–LAX 八段简报已实测成功。服务器当前使用 Node 16.20.2 实验性 fetch（系统 glibc 2.17 无法运行 Node 18 二进制）；后续建议升级服务器系统或迁移至支持 Node 18+ 的环境。

## 9. 生成团队 Distribution 证书与 Distribution P12

2026-12-23 查 App Store Connect API：团队 `9TBWWVQQ3L` 当时只有 1 张有效的 Apple Development 证书（`U4QJK449VP`）；原共享分发证书 `CHJ7J3HDGP` 已被吊销（API 返回 404），TonePurge / NoteScope / MerryCard 的旧 App Store Profile 全部变为 `INVALID`，旧 `TonePurge_Distribution.p12` 也不能再用。因此为 AskPilot 新生成了一张团队分发证书；后续其他 App 出新包时，也要用这张新证书重建各自的 App Store Profile。

> Apple Developer 的 Create a New Certificate 页面里，`Apple Development` 可能变灰并显示 `Maximum number of certificates generated`（开发证书有数量上限）。这不影响发布证书：App Store Profile 用的是分发证书，直接选 **iOS Distribution (App Store Connect and Ad Hoc)**。

1. 生成 Distribution 私钥与 CSR：

```bash
cd "$HOME/Desktop/lishuo_tong/cert_list/askpilot"
openssl genrsa -out askpilot-dist.key 2048
chmod 600 askpilot-dist.key
openssl req -new -key askpilot-dist.key \
  -out askpilot-dist.certSigningRequest \
  -subj "/CN=AskPilot Distribution/OU=9TBWWVQQ3L/O=Xin Tong/C=CN"
```

2. Certificates → `+` → **iOS Distribution (App Store Connect and Ad Hoc)** → 上传 `askpilot-dist.certSigningRequest` → Generate → 下载保存为 `askpilot-dist.cer`。

3. 校验公钥哈希、转 PEM 并导出 P12（旧版算法，HBuilderX 才能识别）：

```bash
CERT_DIR="$HOME/Desktop/lishuo_tong/cert_list/askpilot"

openssl x509 -inform DER -in "$CERT_DIR/askpilot-dist.cer" -pubkey -noout \
  | openssl pkey -pubin -outform DER | shasum -a 256
openssl pkey -in "$CERT_DIR/askpilot-dist.key" -pubout -outform DER | shasum -a 256

openssl x509 -inform DER -in "$CERT_DIR/askpilot-dist.cer" \
  -out "$CERT_DIR/askpilot-dist.pem"
openssl pkcs12 -export \
  -inkey "$CERT_DIR/askpilot-dist.key" \
  -in "$CERT_DIR/askpilot-dist.pem" \
  -out "$CERT_DIR/askpilot-dist.p12" \
  -keypbe PBE-SHA1-3DES -certpbe PBE-SHA1-3DES -macalg sha1
chmod 600 "$CERT_DIR/askpilot-dist.p12"
```

两行公钥哈希本次均为 `cc460f280389b56caece28740d693be436f50adc0a6471b4ebf4664cb3328797`。P12 导出密码为本机自设，不写进文档。

4. Profiles → `+` → **App Store Connect** → App ID 选 `com.yuchetech.askpilot (AskPilot)` → 证书选新生成的 `Apple Distribution: Xin Tong (9TBWWVQQ3L)` → 名称 `AskPilot_AppStore` → Generate → 下载保存为 `AskPilot_AppStore.mobileprovision`。

本次实测：

- 证书：`iOS Distribution: Xin Tong (9TBWWVQQ3L)`（Apple 后台列表显示 `Apple Distribution`，codesign Authority 显示 `iPhone Distribution`），序列号 `5A332823A91605ED2D99C857875957BF`，SHA-1 `D5:1D:88:B1:61:23:A3:31:33:A8:C5:92:C0:99:9B:AD:64:63:E4:54`，有效期至 2027-12-23。
- Profile：`AskPilot_AppStore`，UUID `b4311693-3daf-4438-82e0-d15f8cb1465c`，App Store Connect API 状态 `ACTIVE`。

## 10. 检查 App Store Profile 与 Distribution P12 匹配

```bash
CERT_DIR="$HOME/Desktop/lishuo_tong/cert_list/askpilot"
security cms -D -i "$CERT_DIR/AskPilot_AppStore.mobileprovision" \
  > /tmp/askpilot-appstore.plist

plutil -extract Name raw -o - /tmp/askpilot-appstore.plist
plutil -extract Entitlements.application-identifier raw -o - /tmp/askpilot-appstore.plist
plutil -extract Entitlements.get-task-allow raw -o - /tmp/askpilot-appstore.plist

python3 - <<'PY'
import plistlib
with open('/tmp/askpilot-appstore.plist', 'rb') as f:
    profile = plistlib.load(f)
with open('/tmp/askpilot-appstore-cert.der', 'wb') as f:
    f.write(profile['DeveloperCertificates'][0])
print('Profile:', profile.get('Name'))
print('Devices:', len(profile.get('ProvisionedDevices', [])))
PY

openssl x509 -inform DER -in /tmp/askpilot-appstore-cert.der \
  -noout -subject -dates -fingerprint -sha1

CERT_DIR="$HOME/Desktop/lishuo_tong/cert_list/askpilot"
openssl pkcs12 -legacy -in "$CERT_DIR/askpilot-dist.p12" \
  -clcerts -nokeys | openssl x509 -noout -subject -dates -fingerprint -sha1
```

读取 P12 时输入导出时设置的密码。本次实测：`AskPilot_AppStore`，`application-identifier=9TBWWVQQ3L.com.yuchetech.askpilot`，`get-task-allow=false`，`ProvisionedDevices=0`，`beta-reports-active=true`；Profile 内嵌证书与 P12 证书的 SHA-1 均为 `D5:1D:88:B1:61:23:A3:31:33:A8:C5:92:C0:99:9B:AD:64:63:E4:54`。

## 11. 自定义基座：三条命令与执行时机

以下命令可从任意目录执行。工具路径不变，项目路径都指向 AskPilot 的 lishuo_xiangmu4。

### 11.1 工程初始化（每个工程首次配置时运行一次）

在 HBuilderX 导入工程后、第一次运行到 iOS 真机前执行。补齐 `.hbuilderx/launch.json` 的 `custom` 和 `customPlaygroundType: local`，不会生成 IPA。

```bash
"$HOME/Desktop/西柚桃-前后端代码/tools/ios-custom-base" init \
  "$HOME/Desktop/lishuo_tong/xiagnmu_list/askpilot/lishuo_xiangmu4"
```

### 11.2 云打包前预检（每次生成新 IPA 前）

如果要出新 IPA，先按第 6.2 节同步 manifest 并递增版本，再运行只读预检。检查工程配置、API 所需模块（AskPilot 为 Payment / Share）、IAP、隐私文案、统计、图标路径和启动配置。有 FAIL 先修，不要提交云打包；此命令不会递增版本，不验证最终 IPA。

```bash
"$HOME/Desktop/西柚桃-前后端代码/tools/ios-custom-base" check \
  "$HOME/Desktop/lishuo_tong/xiagnmu_list/askpilot/lishuo_xiangmu4"
```

### 11.3 安装并启动（调试基座生成后、真机运行前）

确认新 `unpackage/debug/iOS_debug.ipa` 已生成、iPhone 已连接并信任此 Mac，且设备 UDID 已加入 Development Profile。该命令检查调试 IPA 的版本、Bundle ID、Profile 和原生配置，通过后用 devicectl 安装、回读设备构建号，再尝试由 HBuilderX 启动。只跑 `check` 不会更新手机；此命令不用于 TestFlight IPA。

```bash
"$HOME/Desktop/西柚桃-前后端代码/tools/ios-custom-base" install \
  "$HOME/Desktop/lishuo_tong/xiagnmu_list/askpilot/lishuo_xiangmu4" --launch
```

## 12. 打包 TF（TestFlight / App Store）

2026-12-23 发布签名已就绪：`AskPilot_AppStore.mobileprovision`（ASC 状态 `ACTIVE`）与 `askpilot-dist.p12`；versionCode 106 的发布 IPA 已用 `tools/verify-ipa.sh` 实测 27/27 通过。是否已上传以及 App Store Connect 已用哪些构建号，以 AskPilot → TestFlight 实际列表为准。

### 12.1 App Store Profile 与 Distribution P12（已完成）

1. Profile `AskPilot_AppStore`、团队 Distribution 证书与 P12 已按[第 9 节](#dist-cert)生成，并按[第 10 节](#dist-check)核对匹配。材料都在 `~/Desktop/lishuo_tong/cert_list/askpilot/`：
   - Profile：`AskPilot_AppStore.mobileprovision`
   - 私钥证书：`askpilot-dist.p12`
2. 不要用同目录里旧的 `TonePurge_Distribution.p12`：它对应的旧共享分发证书已被吊销。不能复用其他 App 的 Profile，也不能用 `askpilot-dev.p12` 打发布包。
3. 若 HBuilderX 报 Profile 与私钥证书不匹配，分别确认文件选对、密码正确、证书匹配及材料未过期。

### 12.2 云打包前同步 manifest 并递增 versionCode

先在 App Store Connect 的 AskPilot → TestFlight 查看 1.0.0 已用的构建号。每生成一份新 IPA，运行一次项目自己的同步脚本；如果本地版本落后，先对齐 `manifest.canonical.json` 的构建号，使同步后的号码高于该版本已上传的构建号。当前 `versionCode` 为 106（对应 2026-12-23 的发布 IPA），再同步一次会变成 107。命令必须在 AskPilot 的 `lishuo_xiangmu4` 下执行，不使用 MerryCard 的同步脚本。

```bash
cd "$HOME/Desktop/lishuo_tong/xiagnmu_list/askpilot/lishuo_xiangmu4" &&
  ./tools/sync-manifest.sh &&
  "$HOME/Desktop/西柚桃-前后端代码/tools/ios-custom-base" check "$PWD"
```

确认终端显示新的 versionCode、预检无 FAIL，并在 HBuilderX 的 manifest 或打包窗口看到相同版本号后再打包。`--no-bump` 仍会同步文件，不能用于解决版本号重复。

### 12.3 HBuilderX 云打包（发布包）

- 进入 发行 → 原生 App 云打包，平台选 iOS。Bundle ID 为 `com.yuchetech.askpilot`，DCloud appid 为 `__UNI__8CBDB70`。
- Profile 选 `AskPilot_AppStore.mobileprovision`，私钥证书选 `askpilot-dist.p12`；密码填这份 P12 的导出密码，不填写 Apple 登录密码。
- 不勾选「自定义调试基座」；取消「快速安心打包」（否则 `lpkg` 不会更新 `CFBundleVersion`）。按当前 AskPilot 配置，不勾 dSYM 和 IDFA。打包完成后下载这次生成的发布 IPA，不要用 `iOS_debug.ipa`。

### 12.4 打包出 IPA 后：检查 → 上传

工程已有 `tools/verify-ipa.sh`，共 27 项：Bundle ID、版本号与短版本号、出口合规、uni 统计开关与代码残留、IAP 通道注册与原生符号、`orderInfo` 形态、IAP 流程（`getProvider` / `requestProduct` / `restoreCompletedTransactions` / `finishTransaction`）、手动关单、3 个产品 ID、3 个线上 URL、AppIcon 120/180/1024、Distribution 签名、Team、App Store Profile 名称/App ID/`get-task-allow`/`beta-reports-active`/无设备、构建平台与 arm64。脚本默认读取 `lishuo_xiangmu4/manifest.json` 比对版本号。2026-12-23 的 versionCode 106 IPA 实测 27/27 全部通过。

```bash
cd "$HOME/Desktop/lishuo_tong/xiagnmu_list/askpilot/lishuo_xiangmu4"
./tools/verify-ipa.sh "/Users/fanzhang/Desktop/__UNI__8CBDB70_1223142109.ipa"
# 27 项全部通过才继续；IPA 路径按实际下载文件替换

# 上传前校验
xcrun altool --validate-app \
  -f "/Users/fanzhang/Desktop/__UNI__8CBDB70_1223142109.ipa" \
  -t ios \
  --apiKey YVJ688D384 \
  --apiIssuer 833a9093-b2c0-46f7-9908-fdaedbbe3786

# 正式上传
xcrun altool --upload-app \
  -f "/Users/fanzhang/Desktop/__UNI__8CBDB70_1223142109.ipa" \
  -t ios \
  --apiKey YVJ688D384 \
  --apiIssuer 833a9093-b2c0-46f7-9908-fdaedbbe3786

# 校验看到 Validation succeeded / No errors 后再执行上传
# 409 版本号重复：回 sync-manifest.sh 自动 +1（当前 106 → 107）后重新打包
```

- API Key 是团队级 App Store Connect Key（Key ID `YVJ688D384`，Issuer `833a9093-b2c0-46f7-9908-fdaedbbe3786`），`AuthKey_YVJ688D384.p8` 已放在 `~/.appstoreconnect/private_keys/`，同一团队其他 App 也用它。
- 上传后回 App Store Connect → AskPilot → TestFlight，确认构建处理完成，再分配给测试组或选作 App Store 提审构建。遇到 409 且错误明确为构建号重复时，回到第 12.2 节递增并重新打包、校验；不要重复上传同一个 IPA。

## 安全提醒

`.key` 和 `.p12` 是私密签名材料，不要上传到网站、仓库或截图。不要在本文记录 P12 密码或服务器口令。
