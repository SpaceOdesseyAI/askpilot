# AskPilot: Turbulence Forecast

出发前告诉恐飞乘客"这趟航班颠不颠、颠在哪一段、为什么、飞行员会怎么做、我该怎么应对"的 iOS App（uni-app）。免费首个航班总体结论，付费解锁逐段飞行员式简报 + 航线图 + 保存行程/离线查看；覆盖美国本土与国际航班。

## 状态
- App Store Connect 占位完成（2026-12-22）：App ID 6850532911，Bundle com.yuchetech.askpilot，SKU askpilot001，副标题与 Weather/Travel 分类已保存，1.0 Prepare for Submission；订阅组 AskPilot Pro（22738490），三档 IAP 均 Ready to Submit、Family Sharing 关闭、175 区（详见 SYNC.md）。
- PRD、原型（7 屏）、宣传图（6 张）、icon 定版、数据链路实测均已完成。
- Day-1 已开工（2026-12-22）：backend 已部署到 `https://ykp.yuchetech.com/askpilot/api/`，线上健康检查、机场搜索和 JFK-LAX 简报实测通过；app uni-app 骨架 8 页 + IAP/门控/离线机场库，API_BASE 已配置。签名/真机验证仍待完成。

## 打包提醒
- 旧 Apple 证书（Development×2、iOS Development、Distribution）已于 2026-12-22 由猫哥吊销删除，关联 provisioning profiles 已失效。打包/上传前必须用新证书重新生成 profiles 再签名，不要再用旧证书。线上已发布 App 与待审提交不受影响。

## 已定版要点
- 标题 AskPilot: Turbulence Forecast；副标题 Fear of Flying, Calm & Bumpy
- 分类：Weather 主 / Travel 副；Bundle ID com.yuchetech.askpilot
- 付费：单次简报 $4.99 一次性 / 周订阅 $6.99 / 年订阅 $19.99（Best Value 默认）
- Icon：Option 05 Plane Over Waves
- 数据：全免费分层（NOAA GTG/GTGN 美国本土，GFS 自算 + 全球 SIGMET 国际航线），标注估算，不承诺飞行安全

## 目录结构
- `SYNC.md` — 已定版字段单一事实源（改动先改这里再同步全仓）
- `docs/` — PRD、数据链路实测报告、真机测试用例
- `store/` — 商店元数据定版字段（`metadata-pack.md`）、完整元数据包含点点关键词热度/趋势/竞品覆盖与策略（`metadata-pack-full.md`）、给 ASO 同事的方向说明（`aso-brief.md`，已查数据都在里面，无需重复查）、icon/宣传图素材
- `prototype/` — Stitch 原型屏、宣传图、设计系统
- `app/` — uni-app 代码（占位后开工）
- `backend/` — 数据链路后端服务
- `web-pages/` — 条款/隐私/支持页
