# app — AskPilot uni-app（Day-1 骨架）

- 基座：沿用 MerryCard 固定模板结构（Vue3）；manifest 启用 Payment + Share（无 Gallery/Camera，本工程当前没有本地提醒调用），IAP 的 appleiap 通道已配置，ITSAppUsesNonExemptEncryption=false。
- DCloud appid 当前为 `__UNI__8CBDB70`；Bundle ID 为 `com.yuchetech.askpilot`。打包前请在 HBuilderX 确认 appid 是该工程实际登记值。
- 页面：Home/Input（离线机场搜索 3,244 个，OurAirports 公共领域）、Free Conclusion、Paid Briefing（时间线色带+逐段）、Route Map（canvas 分段着色，仅该页挂载）、Saved Trips（登机牌卡+离线缓存）、Knowledge（6 张静态卡）、Paywall（三档，Best Value 年付默认，恢复购买，条款/隐私）、Settings。
- IAP：common/iap.js 沿用 TonePurge/MerryCard 已审计逻辑（manualFinishTransaction、fail-closed、价格只信 Apple 本地化返回）；single 绑定 trip key 解锁，weekly/yearly 订阅到期回落。
- 后端地址：common/config.js `API_BASE` 指向已部署服务 `https://ykp.yuchetech.com/askpilot/api`；线上 `/health`、机场搜索及 JFK-LAX 简报已实测通过。
- Icon：源图 `static/icon-1024.png`（1024×1024，无透明通道）。已由该源图生成 `static/icons/` 下全部 iPhone 图标（120/180/40/60/58/87/80/120）、iPad 常用尺寸（20/29/40/58/76/80/152/167）和 Android 密度图标（72/96/144/192）；manifest 已映射 iOS iPhone 与 Android 图标。当前目标仍为纯 iPhone。
- 待真机验证：基座冒烟、沙盒三档购买/恢复、canvas 航线图点按、输入键盘。本目录目前没有本地提醒实现；若要保留 PRD 中的提醒功能，需要补回提醒代码并启用 Push 模块。
