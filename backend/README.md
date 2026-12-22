# backend — AskPilot 数据链路服务（Day-1 本地可运行版）

状态：**本地可运行，未部署。** 部署位置等猫哥确认（Xin 2026-12-22 定），确认前不要上任何服务器。

## 架构
- `server.js` — Node ≥18，零 npm 依赖。接口：
  - `GET /health`
  - `GET /airports?q=` 机场搜索（离线库，OurAirports 公共领域数据筛选，3,244 个定期航班机场）
  - `GET /briefing?origin=JFK&dest=LAX&departure=<ISO8601>` → 总体结论 + 8 段逐段简报（等级/成因/飞行员做法/乘客建议）+ 数据来源 + 更新时间 + 估算标注
- `worker/grib_worker.py` — Python GRIB 解析（eccodes + numpy）：
  - `gfs`：NOMADS filter 子集（U/V/HGT × 200/250/300 hPa，约 5.8MB）自算 Ellrod TI，极地掩膜
  - `gtg`：NOAA DAFS GTG 用 .idx + HTTP byte-range 只取 FL350 层（约 1.1MB，禁止整文件 164MB）
- `lib/awc.js` — AWC SIGMET/G-AIRMET/PIREP 拉取 + 10 分钟缓存 + 旧缓存降级
- 分段定级：每段 5 个采样点取次高等级（平滑，防单点尖峰）；SIGMET 命中至少 light 并显式提示；阈值保守宁可低报
- 降级：GTG 失败自动落 GFS 估算层；AWC 失败用旧缓存并标 stale；全失败返回 503，不出假数据
- GTGN 临飞叠加：Day-1 未接（GTG 已覆盖 CONUS ≤18h），列为后续项

## 本地运行
```bash
pip install -r requirements.txt   # eccodes, numpy
node server.js                    # PORT 默认 8787
curl "http://localhost:8787/briefing?origin=JFK&dest=LHR&departure=2026-12-23T01:00:00Z"
npm test                          # 冒烟测试
```
无密钥：全部数据源为 NOAA 免费接口，无需 API key。`.env.example` 只有端口/路径配置。

## 需要猫哥确认的部署事项（确认后再部署）
1. **服务器**：部署在哪台（现有 ykp 服务器还是新机）？需 Node ≥18 + Python3 + eccodes/numpy，磁盘缓存约几百 MB（GRIB 按时次缓存，worker 每轮自动清理 48 小时前文件）。
2. **域名/路径**：建议 `https://ykp.yuchetech.com/askpilot/api/`（与隐私/支持页同域），或独立子域名；确认后把地址填进 App `common/config.js` 的 `API_BASE`。
3. **HTTPS**：证书与反向代理（nginx）配置；App 只连 HTTPS。
4. **进程守护**：pm2/systemd 常驻 + 开机自启 + 日志轮转。
5. **定时任务**：当前为请求时按需拉取+缓存，无需 cron；如要预热缓存（每 6h 拉 GFS、每小时拉 GTG），部署时再定。
6. **监控**：/health 探活；数据源失败率告警后续加。

## 数据纪律
全免费分层（见 ../docs/data-chain-test.md）；禁用 Open-Meteo 免费层；全球层标注模型估算；不承诺飞行安全；不用精确百分比。
