# SYNC — AskPilot 已定版字段（单一事实源）

确认事实变更时先改本文件，再同步全仓当前面向文件。

| 字段 | 定版值 |
|---|---|
| App 标题 | AskPilot: Turbulence Forecast |
| 副标题 | Fear of Flying, Calm & Bumpy |
| 分类 | 主 Weather / 副 Travel |
| Bundle ID | com.yuchetech.askpilot |
| SKU | askpilot001 |
| App ID（Apple ID） | 6850532911（ASC 占位完成 2026-12-22，1.0 Prepare for Submission） |
| 单次简报 IAP | askpilot.briefing.credit（Apple ID 6850560395），$4.99，一次性不续费，消耗型（买一次用一次、可重复购买；无行程可先买存额度），Ready to Submit，175 区。旧非消耗型 askpilot.briefing.single 已于 2026-12-22 删除 |
| 周订阅 IAP | askpilot.pro.weekly（Apple ID 6850533875），$6.99/周，自动续订，Ready to Submit，175 区 |
| 年订阅 IAP | askpilot.pro.yearly（Apple ID 6850534729），$19.99/年，自动续订，Best Value 默认选中，Ready to Submit，175 区 |
| 订阅组 | AskPilot Pro（组 ID 22738490，周/年同一组） |
| 试用/首年折扣 | 无 |
| Family Sharing | 全部关闭 |
| 免费层 | 首个航班总体结论（整体等级 + 最颠时段）；详细逐段简报/航线图/离线进付费层；知识卡免费 |
| Icon | Option 05 Plane Over Waves（深海军蓝底、白飞机飞越平顺波浪线）忠实高清版，Xin 2026-12-22 已确认定版；文件 `store/assets/icons/`（含全尺寸）+ `app/static/`，旧偏离版已删除 |
| 宣传图 | 6 张 1290×2796，Xin 2026-12-22 已确认定版；文件 `store/assets/promo/`，旧版已删除 |
| 关键词栏 | flight,tracker,free,fly,nervous,flyer,bumpy,calm,calming,jetstream,anxiety,route,wind,aircraft,radar |
| 数据源 | 全免费：美国本土 NOAA GTG（≤18h）+ GTGN 临飞叠加；全球 GFS 自算指数（标注估算）；AWC SIGMET/G-AIRMET/PIREP 警报叠加；禁用 Open-Meteo 免费层 |
| MVP 范围 | 机场+时间输入、免费结论、付费逐段简报、航线图、保存行程、离线/分享、恐飞知识卡、付费墙三档；不做航班号识别/实时追踪/Push 与本地提醒/服务器推送/账号/AI 对话 |
| 表达红线 | 标注数据更新时间与估算性质；不承诺飞行安全；不用精确百分比表述平稳比例 |


> 更新 2026-12-22（Xin）：**取消 Push/本地提醒**（取代同日早些时候“本地提醒已实现/保留”的决定；商店文案、条款/隐私/支持页、PRD、测试用例均已同步删除提醒承诺，保存行程保留、出发前打开 App 刷新简报）。副标题 Fear of Flying, Calm & Bumpy（28/30，calm/bumpy 均 6657，Xin 定版）不变。ASC 副标题待同步修改。
> 更新 2026-12-22（Xin）：单次档无行程也可购买，先买后用——无 trip key 购买发一个 briefing credit，下次查航班自动抵用；有 trip key 直接解锁该行程。
