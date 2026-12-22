# backend — AskPilot 数据链路服务

状态：**已部署并通过线上实测**（2026-12-22）。线上地址为 `https://ykp.yuchetech.com/askpilot/api/`，服务器目录为 `/www/wwwroot/ykp.yuchetech.com/askpilot/backend`。`/health`、机场搜索和 JFK–LAX 八段简报均已实测成功。

线上使用 PM2 进程 `askpilot-backend`，本机监听 `127.0.0.1:18787`，由现有 Nginx HTTPS vhost 代理 `/askpilot/api/`。该 CentOS 7 主机 glibc 2.17 不支持其已安装的 Node 18 二进制，因此当前用 Node 16.20.2 的实验性 fetch 启动；完整简报实测通过。后续建议迁到较新系统/Node 18+，避免依赖实验性 API。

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

## 线上运维
- PM2 进程：`askpilot-backend`；配置已 `pm2 save`。
- Nginx 片段：`/www/server/panel/vhost/nginx/extension/ykp.yuchetech.com/askpilot.conf`；`nginx -t` 已通过。
- 运行目录：`/www/wwwroot/ykp.yuchetech.com/askpilot/backend`；Python venv 为 `.venv`，GRIB 缓存为 `cache/`。
- 环境：`PORT=18787`、`PYTHON_BIN=/www/wwwroot/ykp.yuchetech.com/askpilot/backend/.venv/bin/python`、`ASKPILOT_CACHE=/www/wwwroot/ykp.yuchetech.com/askpilot/backend/cache`、`TRUST_PROXY=1`。
- 依赖：Python 3.9、NumPy 2.0.2、Python eccodes 2.42.0；系统 ecCodes 2.30.0（绑定提示推荐 2.39+，但线上简报实测成功）。
- 数据按请求拉取并缓存，不需要 cron。健康检查：`curl https://ykp.yuchetech.com/askpilot/api/health`。
- 仍需后续补充：失败率告警/日志轮转，以及升级到原生支持 Node 18+ 的服务器运行环境。

## 数据纪律
全免费分层（见 ../docs/data-chain-test.md）；禁用 Open-Meteo 免费层；全球层标注模型估算；不承诺飞行安全；不用精确百分比。
