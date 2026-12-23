# 错误合集检查：iOS 自定义基座与 Apple IAP

适用：uni-app / HBuilderX 新 App。参见 [NoteScope 踩坑复盘](https://ykp.yuchetech.com/app-docs/notescope-07-postmortem.html)和 [AskPilot 签名指南](https://ykp.yuchetech.com/app-docs/askpilot-ios-signing.html)。

## 1. 付费墙报错示例

### 报错 1：Prices could not be loaded from the App Store. Check your connection and reopen this page.

页面没有拿到所需的可显示价格，不能据此断定网络故障。在 HBuilderX 控制台搜 `[AskPilot IAP]`：

- 没有 `appleiap` provider：确认手机运行的是新自定义基座，再核对 IPA 的原生注册和源码配置路径。只同步 JS 不会补进原生通道。
- `requestProduct` 返回空或缺商品：核对同一 App 下的 Bundle ID、商品 ID、测试地区可用性和价格，以及付费协议、税务、银行状态和沙盒环境。AskPilot 的消耗型 `askpilot.briefing.credit` 不在订阅组里；周/年“准备提交”不等于手机已能查到商品。
- 返回商品但价格仍是 `—`：查看 `price` 和 `pricelocal`，检查价格解析。不要写死币种或用假价格放行购买；AskPilot 当前要求三档价格均可用才放行。
- 有失败或超时日志：保留错误和时间戳再查 StoreKit、沙盒或网络。旧界面即使请求已失败，也可能仍显示 “Loading prices…”。

### 报错 2：Restore is unavailable right now. Please retry.

恢复流程异常，不等于账号没有购买记录。先确认有 `appleiap` 和 `restoreCompletedTransactions`；通道正常后再查具体恢复错误及沙盒环境。没有可恢复订阅应走正常空结果；已经完成的消耗型购买通常不可恢复。

### 报错 3：finishTransaction failed, reason=channel-error

购买成功回调和写入本地权益发生在关闭交易之前，因此 `finishTransaction` 失败不能单独说明购买失败，也不能证明 Apple 是否仍保留未关闭交易。采集完整错误码/信息、交易来源（purchase/restore）和时间；不要记录完整收据或交易号。确认权益已到账，并用 Restore 测试恢复行为；交易未关闭时可能再次投递，发放逻辑必须按交易 ID 幂等。

### 报错 4：Route map `TypeError ... pts[Math.min(i, pts.length - 1)].level`

若解锁后的航线图在简报分段还没加载完成时执行 `onReady`，`pts` 可能为空，旧代码仍读取 `pts[-1].level`，导致页面报错。等异步简报到齐再绘制；绘制函数必须检查空分段、缺坐标和 `unknown` 等级，未知等级画中性灰线，不要直接访问未经检查的数组元素。这是 JS 页面竞态/空数据防护问题，修复后通常只需重新运行 JS，不需要重打原生基座。

**AskPilot IAP 实例：**旧基座声明了 `Payment`，但 `feature.plist` 的 `Payment.extend` 为空；源码的 `sdkConfigs` 曾放错层级。移入 `app-plus.distribute.sdkConfigs.payment.appleiap` 后重打，103 号 IPA 已核实 `Payment.extend.appleiap = PGPlatbyIAP`。这只证明新 IPA 注册了通道，不能证明手机此刻在跑该包或 Apple 已返回商品。后续价格恢复的具体原因没有运行时日志证实。

## 2. 打包前按源码查模块

- `uni.requestPayment` / `appleiap` → `Payment` + `app-plus.distribute.sdkConfigs.payment.appleiap`。Apple Pay 不等于 App 内购买。
- `uni.shareWithSystem` → `Share`；AskPilot 曾漏配。
- `uni.chooseImage` / `uni.saveImageToPhotosAlbum` → 现有工具会按调用检查 Camera / Gallery 及权限说明；仍需核对实际调用来源和权限范围。
- `uni.createPushMessage` / `plus.push`、定位、扫码、原生插件 → 按所用 API 单独核对模块、SDK、权限和 Profile。现有工具没有覆盖所有 API；未使用的能力不要盲开。
- 手工核对 Development Profile 的 App ID、证书、设备、有效期。`ios-custom-base check` 只是静态预检，不会证明签名材料正确或 Apple 后台商品可用。

## 3. 图标错误与检查

图标要同时满足 manifest 映射、文件存在、图片格式和对应槽位像素尺寸。单改 manifest 不会更新设备上已经安装的 IPA；修复图标后必须重新云打包，再安装新 IPA。曾出现图标配置/资源需要重打包才能生效的问题。

macOS 可用下面的 shell/Python 检查逐个读取 manifest 中 iOS/Android 图标的实际尺寸。它是只读检查，路径按工程改成绝对路径：

```bash
PROJECT="/绝对路径/到/App工程"
python3 - "$PROJECT" <<'PY'
import json, os, subprocess, sys
root = os.path.abspath(sys.argv[1])
with open(os.path.join(root, 'manifest.json'), encoding='utf-8') as f:
    manifest = json.load(f)
icons = manifest.get('app-plus', {}).get('distribute', {}).get('icons', {})
paths = []
def walk(node):
    if isinstance(node, dict):
        for value in node.values(): walk(value)
    elif isinstance(node, str): paths.append(node)
walk(icons)
failed = False
for rel in paths:
    path = os.path.join(root, rel)
    if not os.path.isfile(path):
        print('FAIL missing:', rel); failed = True; continue
    p = subprocess.run(['sips', '-g', 'pixelWidth', '-g', 'pixelHeight', path], capture_output=True, text=True)
    dims = [line.rsplit(':', 1)[-1].strip() for line in p.stdout.splitlines()
            if 'pixelWidth:' in line or 'pixelHeight:' in line]
    if p.returncode or len(dims) != 2:
        print('FAIL unreadable:', rel); failed = True; continue
    print(('OK   ' if dims[0] == dims[1] else 'CHECK') + ' %s: %sx%s' % (rel, dims[0], dims[1]))
print('Compare slots: iPhone app@2x 120x120, app@3x 180x180, App Store 1024x1024.')
sys.exit(1 if failed else 0)
PY
```

脚本仅汇报文件存在和宽高，不会按槽位自动判定错误；需逐项检查（例如 iPhone `app@2x`=120、`app@3x`=180、`appstore`=1024）。检查 IPA 内图标资源是否更新。Android/iPad 资源也按实际构建目标核对；生成了文件不代表对应平台已经构建验证。

## 4. 新 App 可复用的 shell 检查流程

```bash
PROJECT="/绝对路径/到/新App工程"
TOOL="$HOME/Desktop/西柚桃-前后端代码/tools/ios-custom-base"

# 第一次：创建本工程 HBuilderX 本地自定义基座配置
"$TOOL" init "$PROJECT"

# 每次要生成新的云端 IPA（调试基座或 TF/App Store）前：
# 先审阅本工程专用脚本是否绑定了正确 canonical/build manifest、appid、Bundle ID。
# 新项目脚本应根据本工程模块、IAP、权限和图标配置定制。
# 仅当此项目已有并确认过自己的同步脚本时，才执行：
# (cd "$PROJECT" && ./tools/sync-manifest.sh)

# HBuilderX 云打包前，只读静态预检（不会递增 versionCode）
"$TOOL" check "$PROJECT"

# 调试基座 IPA 生成后，连接已登记的 iPhone，校验并安装
"$TOOL" install "$PROJECT" --launch
```

- 新 App 可复用通用 `ios-custom-base init/check/install`，只需传真实工程路径。工具覆盖有限；PASS 不代替 HBuilderX 配置、证书/Profile 核验、IPA 审查和真机测试。
- 工具没有通用的 manifest 同步/递增命令。每个 App 的 `sync-manifest.sh` 都要按自己的目录结构、canonical/build manifest、DCloud appid、Bundle ID 和模块适配。绝不能进入 MerryCard 目录对新项目执行其旧脚本；AskPilot 脚本也写死 AskPilot 的 ID，不能直接复用。
- 工程专用同步脚本的版本策略要明写并验证。AskPilot 脚本规定每个新云包（调试基座和 TF/App Store）前递增 `versionCode`；MerryCard 第 12.2 节也应理解为每次要生成新云包前递增，不限 TF。`--no-bump` 仍会写 manifest，不是纯只读检查。
- `install` 是打包后检查：核对 IPA 版本、内置模块、IAP 原生注册、开发 Profile 与设备，再安装。它不会生成 IPA，也不会实测 Apple 商品查询或 Restore。

## 5. versionCode：哪些构建需要递增？

**每次生成新的云端 IPA 都应使用新的构建号**，包括自定义调试基座和 TestFlight/App Store 包。`versionName` 可保持不变，`versionCode`（iOS `CFBundleVersion`）递增；具体由本工程已审阅的同步脚本完成。不要因为构建用途是调试基座就复用旧号。

### 已有项目的命令

AskPilot：

```bash
cd "$HOME/Desktop/lishuo_tong/xiagnmu_list/askpilot/lishuo_xiangmu4"
./tools/sync-manifest.sh
```

MerryCard（此脚本实际位于 `merrycard/tools/`，它自己会写入 `lishuo-xiangmu3/manifest.json`）：

```bash
cd "$HOME/Desktop/lishuo_tong/xiagnmu_list/merrycard"
./tools/sync-manifest.sh
```

两条命令都要在**每次准备云打一个新 IPA 之前**运行，调试基座和 TF/App Store 都算。脚本会把 canonical manifest 同步到对应 build manifest 并递增；然后再执行 `ios-custom-base check`，确认实际 build manifest 没被 GUI 保存操作冲掉关键配置，再去 HBuilderX 打包。不要把 `--no-bump` 当成预检：这两个项目的选项仍会写文件。

### 新建 App 怎么办

上面的两个 `sync-manifest.sh` **不能原样通用到新 App**。MerryCard 脚本写死了 Bundle ID、DCloud appid、模块和目标 manifest 路径；AskPilot 脚本也写死 AskPilot 的 ID 和字段要求。误用会把别的工程 manifest 覆盖成原项目配置，或直接因校验不符而退出。

具体来说，两份脚本除 Bundle ID 外，还有这些项目差异：

| 项目 | AskPilot | MerryCard |
| --- | --- | --- |
| Canonical manifest | 脚本目录上级的 `manifest.canonical.json` | 脚本目录上级的 `manifest.canonical.json` |
| Build manifest 写入目标 | 同级 `manifest.json` | 子目录 `lishuo-xiangmu3/manifest.json` |
| DCloud appid | `__UNI__8CBDB70` | `__UNI__05ACE2F` |
| Bundle ID | `com.yuchetech.askpilot` | `com.yuchetech.merrycard` |
| 强制模块 | `Payment`、`Share` | `Camera`、`Gallery`、`Payment`、`Share` |
| 强制权限文案 | 无额外逐项断言 | Camera、Photo Library 读/写三项都必须有值 |
| IAP 检查 | 两者都要求 `sdkConfigs.payment.appleiap` 和 `inAppPurchase=true` | 同左 |
| 图标检查 | 两者都要求 App Store、iPhone `app@2x`、`app@3x` 路径非空 | 同左 |
| 输出模块清单 | 打印 Payment、Share | 打印 Camera、Gallery、Payment、Share |

两者相同的部分也有结构假设：canonical 文件在脚本目录上一级；从 canonical 读取完整 manifest、仅对 `versionCode` 加一，再把**整个 canonical JSON**写到目标 build manifest；同时把 canonical 本身也写回。它们都要求 `uniStatistics.enable=false`、`ITSAppUsesNonExemptEncryption=false`、IAP capability 和 Apple IAP SDK 配置。若新 App 的目录层级或目标 manifest 不同，只改 appid/Bundle ID 仍不够；若没有 IAP/Camera 等能力，现有断言也要按新 App 实际需求调整。

新 App 可以复用通用 `ios-custom-base check`，但它只预检，不递增版本。要自动同步和递增，先为新 App 建好自己的 canonical manifest，再复制最接近的项目脚本并逐项改、审阅：canonical/build manifest 路径、appid、Bundle ID、需要的模块/权限/SDK/图标断言，以及日志输出；确认脚本的目标路径就是新 App 后，先备份或纳入版本控制，再第一次运行并检查版本号和输出。项目结构不同就要调整读写路径，不能只改工程目录名。

若新 App 没有 canonical manifest/专用脚本，可手动在 HBuilderX 打包前递增 `manifest.json` 的 `versionCode`，但仍需人工保证 DCloud canonical 文件（若存在）与 build manifest 一致；建议先建立专用脚本再批量打包。`ios-custom-base check` 不会替代这一步。

只改 JS/Vue 并同步到已安装基座、不生成新 IPA 时，不需要因这次 JS 更新递增或重打原生包。图标、manifest、模块、SDK、权限等原生包内容改变，需要新 IPA：同步并递增、云打包、验证 IPA、再安装。工具不会创建签名材料或查询 Apple 后台实时状态。

## 6. 新 App 快速检查清单

1. **工程和同步脚本：**核对 canonical 输入、实际 build manifest 输出、DCloud appid、Bundle ID 及项目专属断言；脚本会覆盖整个目标 manifest。
2. **基座与版本：**首次用 `init` 配置本地自定义基座；每个新云包先递增构建号，再跑只读 `check`；仅同步 JS 不递增。
3. **签名：**核对 Team、App ID、证书和 Profile 匹配且有效；调试基座使用 Development Profile 并登记设备，TF/App Store 使用发布签名。
4. **原生能力：**按实际 API 核对模块、SDK、隐私说明；有 IAP 时检查 `app-plus.distribute.sdkConfigs.payment.appleiap`。按项目实况核对统计和加密声明。
5. **图标：**核对路径、槽位和实际像素（App Store 1024、iPhone 主图标 120/180）；设置生成源图不等于已填充各槽位。改图标后重打包并核对成品。
6. **IPA 与安装：**检查产物时间、Bundle ID、`CFBundleVersion`、模块、图标、Profile 和所需的 IAP 原生 provider；安装调试基座后回读设备版本。
7. **真机回归：**测试商品和本地化价格、购买权益、`finishTransaction`、Restore 和关键业务页面；记录原生错误码，不记录收据。
