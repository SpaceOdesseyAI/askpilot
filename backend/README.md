# backend — 数据链路服务

全免费分层，实测报告见 ../docs/data-chain-test.md。

- 美国本土 ≤18h：NOAA DAFS GTG（3km、逐小时、EDR），用 .idx + HTTP byte-range 只取所需高度层，禁止整文件下载。
- 临飞：NOAA GTGN 近实时（约每 15 分钟）叠加。
- 全球 / >18h：GFS 高空风/温度自算 Ellrod 类指数，标注估算；如用 ECMWF Open Data 须 CC BY 4.0 署名。
- 警报叠加：AWC SIGMET/G-AIRMET/PIREP，后端缓存，遵守约 100 req/min 限制。
- 航线模型：机场大圆航线 + 典型巡航高度剖面，按时间-位置-高度采样；强度三级（平稳/轻度/中度），阈值保守宁可低报。
- 降级：数据源延迟/缺失用上一时次或下一层并标注；全失败返回明确错误，不出假数据。
- 禁用 Open-Meteo 免费层（非商用）。
- 部署：域名/HTTPS/定时抓取任务待定，密钥不进仓。
