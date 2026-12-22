# AskPilot 方向说明（请 ASO 帮忙判断）2026-12-22

## 一句话
做一款湍流预报 + 恐飞安抚 App：用户输入出发/到达机场和时间，免费给首个航班总体结论（整体多平稳、最颠哪一段），付费解锁逐段飞行员式简报（何时颠、多久、为什么、飞行员怎么处理、乘客怎么应对）+ 航线图 + 保存行程/离线查看（不做 Push/本地提醒）。覆盖美国本土和国际航班。想请你从 ASO 角度判断：这个方向值不值得做、主词能不能打、元数据有没有问题。

## 为什么选这个方向

### 1. 赛道正在被验证，多个产品已进畅销榜
美区分类畅销榜实查（2026-12-22，Apple RSS top 100）：
- **Weather 畅销榜**：Turbulence Forecast #31、Turbli+ #58。
- **Travel 畅销榜**：Dial A Pilot #61、FlyBud: Turbulence Forecast #63、Flying Calmly #93。
- **Dial A Pilot**（真人飞行员通话，$79/30 分钟、课程 $299）：2026-12-16 上架即进 Travel 畅销榜。证明恐飞用户愿意为"安心"付大钱；其创始人称通话中湍流是第一大话题。
- **Jetcalm**：2026-11-24 上架，首个航班免费、Pro $3.99/月起；暂未进 Weather 畅销 top 100（新品、免费层厚）。
- **Turbli+**：2026-07 上架，订阅墙 $4.99/月、$19.99/年，已进 Weather 畅销 #58。
- **Flying Calmly**：863 个评分，Plus $6.99/月，Travel 畅销 #93，是头部中唯一真正吃到恐飞人群的。
- **Turbulence Forecast**（老产品）：单次预报额度约 $4–5/趟，月订阅 $8.99 起，Weather 畅销 #31。
- 同形态产品已验证两种付费：单次约 $4–5 一趟，或 $4–7/月订阅。用户买的是"这趟航班的确定性"，不是数据本身。

### 2. 高热度关键词多，且能一锅端
Diandian US 实查（2026-12-22）：
- bumpy 6657、calm 6657、flight tracker 6587、pilot 6380、flight tracker free 6141
- turbulence forecast 5719（主词）、calming 5617、fly tracker 5557、travel weather 5504、jetstream 5487、turbulence 5474、flight weather 5192、fear of flying 5161
- nervous flyer 4795
标题+副标题就能压住 4 个 5000+ 词：pilot / turbulence forecast / turbulence / fear of flying。

### 3. 主词是新起来的冬季窗口，拥挤度低
- turbulence forecast：2026 年 1 月–10 月 24 日一直在 4605 地板，10 月 26 日起升破 5000 持续至今，11 月 11 日峰值 5922；竞价 App 数近期在减少。
- 拥挤度：iTunes US exact-name 约 20 个、top 10 评分中位数约 20、#1 仅 218 个评分。头部还没形成壁垒。
- 风险如实说：这是冬季季需求（湍流季+出行季），不是全年稳定热词；拖到 2 月后热度可能回落，所以我们想尽快上，赶冬季窗口+春假。

### 4. 竞品覆盖有缺口，我们补齐两边
- Turbulence Forecast：turbulence forecast #1、turbulence #2，但完全没覆盖恐飞词。
- Turbli+：turbulence forecast #3，但 fear of flying 只排 #142。
- Flying Calmly：turbulence #1、turbulence forecast #2、fear of flying #3，两边都吃，但界面旧、只有强度词没有时段/成因。
- 我们的打法：标题吃湍流主词、副标题吃恐飞词，产品形态做飞行员式简报+安抚，补齐两边。

### 5. 成本和周期可控
- 数据全免费：美国本土 NOAA 官方湍流预报，国际航线全球气象数据自算+官方警报，已实测跑通（美线+三条国际线）。
- 开发 5–7 天可送审；定价三档：单次 $4.99 / 周订阅 $6.99 / 年订阅 $19.99（Best Value），免费首查总体结论。

## 已定版元数据（请帮忙把关）
- 标题：AskPilot: Turbulence Forecast（29/30）
- 副标题：Fear of Flying, Calm & Bumpy（28/30）
- 分类：主 Weather、副 Travel
- 关键词栏（100/100）：flight,tracker,free,fly,nervous,flyer,bumpy,calm,calming,jetstream,anxiety,route,wind,aircraft,radar
- 推广文本、描述、截图文案已按高热词自然分布排好，完整包另附。

## 想请你判断的几个问题
1. 主词 turbulence forecast（5719）打到 top 3 的可行性和周期大概如何？冬季窗口内能不能吃到量？
2. 标题/副标题/关键词栏这个排法有没有问题？有没有更高热、更相关的词我们漏了？
3. 分类 Weather 主 + Travel 副是否合适？有没有更好的类目打法？
4. 上线后打词顺序建议：先主词，还是恐飞词一起打？预算量级大概多少？
5. 你对这个方向整体的判断：值得插队先做吗（排在 MeowWoof 之前）？有什么我们没看到的风险？
