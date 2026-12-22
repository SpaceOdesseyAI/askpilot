# app — uni-app 代码

占位 ID（App ID / Bundle ID / IAP 产品 ID）回填后开工，字段以 ../SYNC.md 为准。

- 固定基座模板：只换 appid / Bundle / icon，基座配置进仓可 diff，锁定 HBuilderX 版本。
- manifest 模块：以 Payment 为主（本产品无相机/相册需求）；模块清单与代码实际调用的原生能力逐项对齐，新增模块单独验证。
- 原生组件注意：canvas/地图类原生层会遮挡 webview 输入，航线图实现需实测点按；每个按钮有可见失败反馈。
- 付费墙与门控按 PRD 第 4 节；IAP ID 必须与 App Store Connect 一致。
