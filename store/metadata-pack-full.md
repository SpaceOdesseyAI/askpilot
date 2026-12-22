# AskPilot 元数据包 2026-12-22（v3 全字段审计版）

## 使用口径
- 数据源统一为 Diandian US；手动实查与 Flying Calmly、Turbli+、Turbulence Forecast 三家竞品词表合并。
- App Store Connect 中按索引字段处理：标题、副标题、关键词栏、推广文本、应用描述、宣传截图文案。高热词自然、均匀分布，不在每个字段机械重复，也不堆砌。
- IAP 显示名不参与搜索索引，不为蹭词改名；用清晰的品牌/套餐名即可。
- `free`、`flight tracker` 等表述以最终功能为准：没有真实免费功能或航班追踪时，提交前必须删除或替换，不能只为覆盖关键词承诺功能。`alerts`/提醒表述已删除——2026-12-22 Xin 决定不做 Push/本地提醒，不得再承诺。
- 分类已定：主分类 Weather，副分类 Travel。ASC 占位完成（2026-12-22）：App ID 6850532911，Bundle com.yuchetech.askpilot，SKU askpilot001，订阅组 AskPilot Pro（22738490），三档 IAP Ready to Submit（weekly 6850533875 / yearly 6850534729 / single 消耗型 askpilot.briefing.credit 6850560395（旧非消耗型已删）），Family Sharing 关闭，175 区。

## 合并关键词证据与处置（Diandian US，2026-12-22）
| 关键词 | 热度 | 来源 | 处置 |
|---|---:|---|---|
| bumpy | 6657 | Flying Calmly 词表 | 关键词、推广、描述、截图 |
| calm | 6657 | Flying Calmly 词表 | 关键词、描述、截图；意图偏冥想，只在飞行安抚语境顺带 |
| flight tracker | 6587 | Xin 实查 | 关键词、描述；赛道拥挤，不进标题 |
| pilot | 6380 | Xin 实查 | 标题、推广、描述、截图 |
| flight tracker free | 6141 | Flying Calmly 词表 | 关键词组合；以真实免费功能为条件 |
| turbulence forecast | 5719 | Xin 实查 | 标题、推广、描述、截图，主词 |
| calming | 5617 | Flying Calmly 词表 | 关键词、描述、截图 |
| fly tracker | 5557 | Flying Calmly 词表 | 关键词、截图 |
| free flight tracker app | 5516 | Turbli+ 词表 | 关键词组合覆盖核心词；以真实免费功能为条件 |
| travel weather | 5504 | Flying Calmly 词表 | 主/副分类词组合、推广、描述、截图；不重复占关键词栏 |
| jetstream | 5487 | Turbli+ 词表 | 关键词、描述、截图 |
| turbulence | 5474 | Xin 实查 | 标题、推广、描述、截图 |
| flight weather | 5192 | Turbli+ 词表 | 关键词 `flight` 与 Weather 分类组合、推广、描述 |
| fear of flying | 5161 | Xin 实查 | 副标题、推广、描述、截图 |
| nervous flyer | 4795 | Xin 实查 | 关键词、描述、截图 |
| turbulence forecast free | 4797 | 竞品词表 | 标题词与关键词 `free` 跨字段组合；以真实免费功能为条件 |
| forecast | 5907 | 老产品词表 | 已由标题和描述自然覆盖，不在关键词栏重复占位 |
| aviation | 5741 | Turbli+ 词表 | 太宽泛，不占关键词栏 |
| aircraft | 5651 | 老产品词表 | 关键词、描述 |
| fly radar | 5398 | 老产品词表 | 关键词组合；以真实航班地图/追踪视图为条件，否则提交前替换 `radar` |
| flight anxiety | 4605 | Xin 实查 | 地板热度，仅关键词组合与描述顺带，不作主词 |

排除：`flight turbulence`、`turbulence tracker` 为 4605 地板；`turbulence alert`、`calm flight`、`bumpy flight` 无指数；竞品品牌词 `skyguru`、`turbli`、`flight aware`、`windfinder`、`flighty` 不用；中文词不进美区英文元数据；`flight test`、`flight control`、`wind tunnel` 意图不符。

### 主词趋势（Xin 于 2026-12-22 在 Diandian 实查）
- `turbulence forecast`：2026 年 1 月至 10 月 24 日均为 4605 地板热度；10 月 26 日起升至 5000 以上并持续至 12 月 22 日，11 月 11 日峰值 5922；流行度走势相同。
- 该词竞价 App 数近期在减少（Xin 实查，未记录具体数值）。
- 解读：这不是圣诞单点峰值，而是 10 月下旬开始、已持续约两个月的冬季季需求；但此前约十个月在地板，说明它有明显的季节性/新需求属性，不能按全年稳定热词估算。1 月上线仍在冬季湍流季内，但需观察热度何时回落，并以春假/夏季出行季做第二轮验证。

## App Store Connect 字段（v3 草案）


### 分类（2026-12-22 定版）
- 主分类：Weather
- 副分类：Travel
- 依据：核心功能是湍流/航线天气预报；Turbulence Forecast、Turbli+、Jetcalm 均以 Weather 为主分类，Jetcalm 副分类为 Travel。Flying Calmly 与 Dial A Pilot 在 Travel，说明恐飞/飞行员场景适合 Travel 作副分类承接。第三方类目数据（GetAppNiche，2026-12-09，美区）显示 Weather 约 4,696 个应用、Travel 约 39,752 个；估算月收入 $1,000+ 占比 Weather 3.9%、Travel 0.51%，Weather 类目竞争面更小，但收入为第三方估算，只作方向参考。主分类决定类目榜单，副分类帮助搜索与浏览承接。

### 标题（29/30）
AskPilot: Turbulence Forecast

覆盖：`pilot` 6380、`turbulence forecast` 5719、`turbulence` 5474。AskPilot 与 Dial A Pilot 同属“问/联系飞行员”场景，但不写对方品牌全名，降低商标与 4.1 混淆风险；不用 CalmPilot，因为 `calm` 6657 的搜索意图偏冥想，Flying Calmly 在该词也只排 #242，覆盖较虚。

### 副标题（28/30）
Fear of Flying, Calm & Bumpy

覆盖：`fear of flying` 5161 + `calm` 6657 + `bumpy` 6657（2026-12-22 Xin 定版，取代 Relief & Alerts）。

### 关键词栏（100/100）
flight,tracker,free,fly,nervous,flyer,bumpy,calm,calming,jetstream,anxiety,route,wind,aircraft,radar

组合覆盖：`flight tracker`、`flight tracker free`、`fly tracker`、`nervous flyer`、`bumpy`、`calm`、`calming`、`jetstream`、`flight anxiety`、`aircraft`、`fly radar`；`travel weather` 由 Travel 副分类与 Weather 主分类承接，`flight weather` 由 `flight` 与 Weather 主分类组合。分类定版后删除与分类名重复的 `travel,weather`，腾出字符给已验证热词 `aircraft` 5651 与 `fly radar` 5398；`radar` 以真实航班地图/追踪视图为条件。

### 推广文本（170/170）
Know your turbulence forecast before you fly. AskPilot calms fear of flying with pilot-style explanations, bumpy timing, flight weather and travel weather for your route.

覆盖：`turbulence forecast`、`fear of flying`、`pilot`、`bumpy`、`flight weather`、`travel weather`、`route`，并以 `calms` 自然承接 calm 语境。

### 应用描述（954 字符，功能范围与订阅条款待确认）
Nervous about turbulence on your next flight? AskPilot gives you a clear turbulence forecast for your exact route, so fear of flying does not have to mean flying blind.

Enter your flight to see when the ride is likely to be smooth, when bumpy moments may begin, and how long they may last. AskPilot explains the flight weather and travel weather along your route in plain pilot language, including how jetstream winds can shape the turbulence you feel.

Built for every nervous flyer, AskPilot combines a flight tracker view with segment timing and calm, pilot-style explanations before departure and during your journey. Understand what the air is doing, why the aircraft moves the way it does, and what pilots normally expect along the route.

Whether flight anxiety affects you once a year or on every trip, AskPilot turns uncertainty into a calming plan: know your turbulence forecast, understand it like a pilot, and travel with greater confidence.

描述覆盖核对：`turbulence forecast`×2、`turbulence`×3、`fear of flying`×1、`pilot`×3、`flight tracker`×1、`nervous flyer`×1、`bumpy`×1、`calm/calming`×2、`jetstream`×1、`flight weather`×1、`travel weather`×1、`flight anxiety`×1、`aircraft`×1，均为自然句内分布（`alerts` 已随提醒功能取消删除）。正式上架版需在功能范围、免费/Pro 边界和订阅价格确定后补齐功能清单与订阅条款，并删除任何未实现功能表述；不得承诺飞行安全。

### 宣传截图文案（6 张）
1. Turbulence Forecast for Your Flight
2. Calm Your Fear of Flying
3. Know When It Gets Bumpy
4. Pilot-Style Jetstream Explanations
5. Travel Weather for Every Flight
6. A Calming Fly Tracker for Nervous Flyers

截图覆盖：`turbulence forecast`、`calm`、`fear of flying`、`bumpy`、`pilot`、`jetstream`、`travel weather`、`calming`、`fly tracker`、`nervous flyer`。截图画面必须与最终真实功能一致。

## 竞品证据摘要
- Flying Calmly：`turbulence` #1、`turbulence forecast` #2、`fear of flying` #3、`nervous flyer` #17，是三家中唯一真正吃到恐飞人群的；863 评分。
- Turbli+：2026-07 新品，`turbulence forecast` #3，但 `fear of flying` 只排 #142，基本没吃到恐飞人群。
- Turbulence Forecast（老产品）：`turbulence forecast` #1、`turbulence` #2，#1 仅 218 评分；完全没覆盖恐飞词。
- Dial A Pilot：2026-12-16 上架，Travel 畅销 #59，通话 $79、课程 $299，是付费证明；有老用户与 TikTok 流量。
- `turbulence forecast` 拥挤度低：iTunes US exact-name 20、top 10 评分中位数 20、#1 218 评分，2026 年新品密集。结论仍是标题吃湍流主词、副标题吃恐飞词，补齐两边。

## 竞品付费点与收费对比（2026-12-22 美区 App Store/官网实查）
| 产品 | 服务范围 | 免费层 | 付费点 | 价格（USD） | 典型付费场景 |
|---|---|---|---|---|---|
| Turbulence Forecast（老产品，218 评分） | 世界湍流地图、针对具体航班的自动预报、专家手工邮件预报 | 地图免费、带广告 | 自动预报额度、订阅分档、去广告 | 月订阅 Traveler 8.99 / Explorer 16.99 / Navigator 27.99；额度包 4 次 19.99、8 次 34.99（约 4–5/次） | 出发前查某一趟航班；常旅客按月买 |
| Turbli+（2026-07 新品，46 评分） | 专业级湍流预报与地图、航班历史离线、统计、自定义私人航班、恐飞教育内容 | 基本无免费使用，须注册并订阅 | 全部功能订阅墙 | 4.99/月、19.99/年 | 已有 Turbli 网站习惯、愿意长期订阅的焦虑乘客 |
| Jetcalm（2026-11-24 上架） | 48 小时内航线逐分钟预报、路线图、机场天气、离线、颠簸计、学习卡 | 首个航班完整预报免费（v1.0.7 起）；无广告无账号 | 更多航班 Trip Pass（价格未取到）或 Pro：无限行程、提醒、2–5 天提前展望、世界地图、多高度层 | Pro 3.99/月、14.99/年、29.99 终身 | 先免费查一趟，行程多/想提前看再付费 |
| Flying Calmly（863 评分） | 输入航班号/日期得湍流报告，保存航班并在出发前推送报告 | 基础报告免费 | Plus：延误/改期自动调整预报、空中按实际航路实时更新 | Plus 6.99/月 | 已订票的恐飞用户，怕临飞变化，要全程盯着 |
| Dial A Pilot（参照，非同形态） | 真人商业飞行员一对一通话、8 节恐飞课程、社区 | 免费恐飞测验 | 通话与课程 | 通话 30 分钟 79；课程 299 | 大行程前夜焦虑峰值，为安心付大钱 |

解读：同形态产品已验证两种付费——单次/额度约 4–5 美元一趟航班，或 4–7 美元/月订阅；Jetcalm 用免费首查换转化、Flying Calmly 用“临飞实时更新”做付费点，说明用户为“这趟航班的确定性”付费，而非为数据本身。AskPilot 定价待定，可考虑单行程通行证与订阅并行。

## 付费方案（Xin 2026-12-22 定：三档并行）
Xin 决定给用户三个选择：一次性查、周订阅、年订阅；价格 4.99/6.99/19.99 已于 2026-12-22 由 Xin 确认，不做首年折扣。
- 免费：首个航班给总体结论（平稳程度、最颠时段），建立信任；详细逐段简报、飞行员式解释、航线图、离线查看进付费层。
- **单次简报 4.99 美元/趟，一次性不续费**：解锁这一趟航班的完整简报。锚点 Turbulence Forecast 单次约 4–5 美元。给只飞一趟、拒绝订阅的人，消除决策摩擦。
- **周订阅 6.99 美元/周，自动续订**：7 天内无限查，覆盖往返+改签。锚点 Flying Calmly Plus 6.99/月为月付上限、周付 6.99 是 OPC 常规锚点档；相对单次 4.99 只加 2 美元即无限查，引导升级。
- **年订阅 19.99 美元/年，自动续订，Best Value 默认选中**：约等于 4 次单查或不到 3 周周付；与 Turbli+ 年付同价。给常旅客/重度焦虑用户。
- 收入测算（小企业计划 15% 佣金生效后）：单次净约 4.24/单（约 236 单达 1,000 美元），周付净约 5.94/周，年付净约 16.99/单（约 59 单达 1,000 美元）；30% 佣金期相应打折。
- 实现注意：单次为消耗型 IAP（askpilot.briefing.credit，买一次用一次、可重复购买）；周/年为同一订阅组自动续订。付费墙同屏须标清“一次性不续费”与“自动续订、可随时取消”，恢复购买入口齐全。

## MVP 功能范围（Xin 2026-12-22 确认：不做复杂，只解决核心问题；目标 5–7 天送审）
**做（与元数据/付费三档对齐）：**
- 输入：出发/到达机场 + 日期时间（航班号可选填作标签，不做自动识别）；机场库离线内置。
- 免费层：首个航班总体结论（平稳程度、最颠时段、数据更新时间）。
- 付费简报：逐段颠簸时间线（何时颠、持续多久、强度等级）、为什么（急流/对流/山地波等成因）、飞行员通常如何应对、乘客应对建议；飞行员式安抚口吻，模板化生成不耗 token。
- 航线图：大圆航线 + 颠簸分段着色（承接 radar/flight tracker 词面，描述中只写 route map，不承诺实时追踪）。
- 保存行程：行程列表保存，出发前打开 App 刷新查看最新简报（不做 Push/本地提醒，不承接 Alerts 词面）。
- 离线查看已生成的简报；分享简报卡片。
- 恐飞知识卡：湍流为什么不危险、怪声解读等静态内容（承接 fear of flying/calm 词面，零成本）。
- 付费墙三档（单次 4.99/周 6.99/年 19.99）+ 恢复购买；隐私/支持页。
**不做（v1.1 以后再议）：**
- 航班号自动识别、实时航班追踪/延误同步（需航班数据接口，可能付费，周期 +5–7 天）。
- Push/本地提醒（2026-12-22 Xin 取消）、服务器推送、账号体系、Apple Watch、AI 对话问飞行员（token 成本+合规风险）。
- 世界湍流地图时间滑杆、多高度层切换（Jetcalm Pro 功能，非核心场景）。
**真实性红线：** free/tracker/radar 表述与实际功能一致，不承诺 alerts/reminders；风险等级标注估算与更新时间，不承诺飞行安全。

## 待定
- 数据源（Xin 2026-12-22 确认：用免费的）：零数据费分层路线，不接付费 API。美国本土 18 小时内用 NOAA DAFS GTG 官方湍流 EDR（3 km、逐小时、GRIB2 免费下载；原型可经 GribStream 免费层 1,200 credits/天调用，规模化再自建 NOMADS 解析以免额度/付费），临近起飞叠加 GTGN 15 分钟 nowcast；全球或 18 小时外用 NOAA GFS（public domain）/ECMWF Open Data（CC BY 4.0，可商用需署名）的高空风温自算 Ellrod TI 等指数，属估算层；官方警报叠加 NOAA AWC 免费无 key API 的全球 SIGMET、CONUS G-AIRMET 与 PIREP。Open-Meteo 免费 API 仅限非商用，订阅型 App 不能直接用免费层。GTG 历史验证 AUC 约 0.78（对飞机实测 EDR）/0.72（对飞行员报告），只能表达风险等级，不能承诺飞行安全或具体颠簸。
- 立项顺序（与 MeowWoof/Phone Tracker 的排期由 Xin 定）；付费三档结构与价格已定
