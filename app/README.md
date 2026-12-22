# app — AskPilot uni-app（Day-1 骨架）

- 基座：沿用 MerryCard 固定模板结构（Vue3），只换 appid/Bundle/icon；manifest 启用 Payment + Push（无 Gallery/Camera，本产品不用相机相册），inAppPurchase capability 开，ITSAppUsesNonExemptEncryption=false。
- appid 为占位 `__UNI__ASKPILOT_PLACEHOLDER`，猫哥建自定义基座时回填真实 DCloud appid 并同步全仓。
- 页面：Home/Input（离线机场搜索 3,244 个，OurAirports 公共领域）、Free Conclusion、Paid Briefing（时间线色带+逐段）、Route Map（canvas 分段着色，仅该页挂载）、Saved Trips（登机牌卡+离线缓存）、Knowledge（6 张静态卡）、Paywall（三档，Best Value 年付默认，恢复购买，条款/隐私）、Settings。
- IAP：common/iap.js 沿用 TonePurge/MerryCard 已审计逻辑（manualFinishTransaction、fail-closed、价格只信 Apple 本地化返回）；single 绑定 trip key 解锁，weekly/yearly 订阅到期回落。
- 后端地址：common/config.js `API_BASE` 指向已部署服务 `https://ykp.yuchetech.com/askpilot/api`；线上 `/health`、机场搜索及 JFK-LAX 简报已实测通过。
- Icon：Option 05 从候选板裁切（199px 源图放大），全尺寸已生成；送审前需高清重绘 1024。
- 待真机验证：基座冒烟、沙盒三档购买/恢复、本地提醒权限与投递、canvas 航线图点按、输入键盘。提醒调度逻辑已写入，但尚未真机验证。
