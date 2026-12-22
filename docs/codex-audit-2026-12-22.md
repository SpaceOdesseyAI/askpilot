# Codex Audit 2026-12-22 (Day-1 skeleton)

Method: codex-cli 0.164, code inline (code-mode host missing in this env, file tools unavailable to Codex). Brief covered manifest/modules, IAP ids vs ASC, gating, paywall, canvas overlay, silent failures, backend honesty. GTG worker not in supplied files — byte-range verified separately in data-chain test (1.09MB layer fetch).

## Major — fixed same day
1. Free-flight limit never enforced (home.vue never checked freeConclusionUsed) → home now routes to paywall after first free conclusion unless Pro/unlocked.
2. Single-flight could charge without unlocking: conclusion/briefing navigated to paywall without trip key, purchase() skipped unlockTrip on empty key → key now passed from all pages; purchase('single') rejects without tripKey before checkout.
3. Restore ignored single purchases → restored single now grants a single credit, consumed to unlock the next checked trip (survives reinstall via Restore).

## Major — accepted limitation, not fixed
4. Entitlement validation is client-side transaction-field checking, no Apple receipt server validation (same pattern as shipped TonePurge/MerryCard). Revisit if revenue justifies backend receipt validation.

## Minor — fixed / noted
5. Paywall "cancel at least 24 hours before" wording inaccurate → reworded to cancel before renewal date.
6. Route-map canvas tap behaviour needs real-device verification (canvas only mounted on routemap page; no inputs on that page).

## Verified clean by Codex
Manifest Payment module + appleiap config matches code; product IDs match ASC; prices from Apple, checkout disabled when unavailable; terms/privacy/restore/auto-renew disclosures present; backend labels GFS estimate, no fabricated data on failure.

## Left for real-device (猫哥)
Sandbox purchase/restore 3 tiers, weekly renewal recovery, canvas taps, local reminders, base smoke + real appid.


> 更新 2026-12-22（Xin）：单次档无行程也可购买，先买后用——无 trip key 购买发一个 briefing credit，下次查航班自动抵用；有 trip key 直接解锁该行程。

> 更新 2026-12-22：单次档改为消耗型 askpilot.briefing.credit（Apple ID 6850560395），旧非消耗型 askpilot.briefing.single 已删；恢复购买不再发放单次额度（消耗型不可恢复），本报告中涉及旧 ID/恢复单次的结论已被此变更取代。

## Re-audit 2026-12-22 (consumable single tier, after 6ac9bbc)
Scope: askpilot.briefing.credit consumable, credit purchase without trip, restore no longer grants single credit. Code fed inline to codex-cli as before; findings verified in code before fixing.

### Major — fixed
1. Restored consumables could be finished without granting credit (app kill after payment → redelivered unfinished via Restore → finished, briefing lost). Restore now grants credit for unprocessed single transactions before finishing.
2. Duplicate purchase callbacks could grant duplicate credits (no txn-id idempotency). Added processed-transaction ledger (`grantSingleOnce`, capped 200) shared by purchase + restore paths.

### Minor — fixed
3. Restore empty-result copy implied consumables recoverable → now states Restore recovers subscriptions only, credits live on device.
4. Purchase error copy falsely claimed "not charged" → neutral wording, directs to Restore / purchase history.
5. Stale non-consumable comments in iap.js → updated to consumable credit model.

### Verified clean by Codex
Subscription restore filters expired, retains unexpired local Pro on empty restore; paywall Single Flight copy (one-time, non-renewing, usable anytime) accurate.

### Left for real-device
Sandbox consumable repeat purchase, kill-app-mid-purchase redelivery, restore with unfinished consumable.

## Full audit 2026-12-22 (Xin request, app + backend)
Method: codex-cli 0.164, full code inline, two passes (app / backend); every finding verified in code before fixing. Codex: app 8 Major/7 Minor, backend 17 Major/8 Minor; verification found 6 more Majors Codex missed (2 app, 4 backend). All clear defects fixed same day; JS/Vue syntax + offline backend unit/HTTP tests pass. Smoke test needs eccodes+network (deployment machine).

### App — fixed
- Trip key corrupted to paywall from conclusion/briefing (double ?key=) → Single purchase unlocked wrong key; all nav keys encodeURIComponent.
- Paywall Terms/Privacy links navigateTo a tabBar page (always fails) → new pages/webview page, fail callbacks.
- Stale locked state after paywall return (non-reactive computed) → onShow refresh on conclusion/briefing/routemap.
- Reminder copy promised unscheduled notifications → honest "coming soon" copy, removed from paywall features. DECISION PENDING (Xin): implement local notifications (Push module + base validation) or ship without and sync subtitle "…& Alerts"/SYNC/store copy.
- Default date UTC off-by-one; api encoding; navigateTo fail callbacks; paywall/iap throw guards; store shape guards + trips cap 30; purchase-callback hang; busy finally; briefing shape validation; home loading/double-tap, free-slot burn when unlocked, stale airport selection, delete confirm; date picker capped +5d (backend window), unknown-segment styling.
- Accepted/known: uni appid placeholder (猫哥 packaging), privacyDescription empty is correct as coded (no NS* APIs; confirm base Info.plist has no unused modules), client-side entitlement/expiry + restore-retains-Pro (prior accepted limitation).

### Backend — fixed
- GTG byte-range unverified (200 = 164MB download) → require 206+Content-Range, size caps; missing GTG EDR fabricated smooth → per-sample GFS fallback; polar/missing TI fabricated smooth → level "unknown", all-unknown 503.
- Cache key truncated departure to hour (wrong segment times); GFS cycle from valid time made >36h departures always 503; naive timestamps server-tz shifted → rejected, strict ISO+tz, window -6h…+120h.
- Advisory validity/altitude filtering; dateline polygon; atomic GRIB/AWC cache writes + magic check; 48h cache cleanup; briefing cache cap+coalescing; rate limit 60/min/IP + 6 concurrent; AWC shape/size/corrupt-cache handling; worker budget vs Node kill; worker output validation (40 samples, ranges); grid-dim guard; CORS/405/generic 500.
- Not-a-bug: prototype lookup (uppercased input; hardened anyway), GFS hourly rounding, ASKPILOT_CACHE env path. Accepted: climb/descent segments use cruise data — copy qualification/product decision pending.
- Verified clean: execFile no shell injection, fixed upstream URLs (no SSRF), no secrets, estimate labelling, all-fail 503.

### Left for real-device / deployment
App: sandbox 3 tiers + consumable repeat/kill-redelivery, paywall-return unlock, Single from conclusion, Terms/Privacy webview, canvas after unlock, renewal timing, txn-date tz, base smoke + Info.plist, tabBar icons. Backend: AWC field names/units on live payload, NOMADS 206 format, GFS grid dims, proxy rate-limit/TRUST_PROXY, eccodes smoke + real JFK-LAX/SIN-NRT briefings.

## Reminder change audit 2026-12-22 (Xin: add local reminders)
Scope: Push module in manifest, app/common/reminders.js (evening-before 19:00 + 3h-before, delay-seconds scheduling, clear+reschedule-all cancel semantics, paid-layer gate), trips/settings/paywall/home wiring, tap-to-trip handler.
Codex findings: 3 High (disable could silently leave notifications if clear fails; partial scheduling failures reported as success; Settings enable bypassed paid-gate messaging), 2 Medium (enable with zero eligible trips reported plain success + permission-prompt copy; home rescheduled before single-credit unlock). All fixed same day: clearFailed surfaced in UI, partial-failure modal/toasts, honest Settings copy (unlocked trips / schedules when unlocked), reschedule moved after credit consumption and added after purchase/restore. Clean: Push module present, delay seconds, past-time filtering, local-only copy.
Code-level only — real-device list in docs/test-cases.md (permission grant/deny, foreground/background/killed delivery, delete/edit/toggle no duplicates, timezone).

## Superseded 2026-12-22 — reminders removed (Xin decision)
The reminder implementation/audit sections above are historical and kept as originally written. Later on 2026-12-22 Xin decided to REMOVE Push/local reminders entirely; current-facing docs/store copy/web pages were synced to delete all reminder promises (saved trips remain, subtitle stays "Fear of Flying, Calm & Bumpy"). Do not treat the sections above as current scope.

## 2026-12-22 晚：Push/本地提醒移除 + Codex 全面复审（Xin 要求）
- 移除：manifest 去 Push 模块与 unipush 配置，删 app/common/reminders.js，App/home/trips/paywall/settings 提醒 UI 与调用全删，商店描述/三页/元数据/测试用例去提醒承诺。副标题 Fear of Flying, Calm & Bumpy 不变。
- Codex 全审（App+后端）：3 Major / 4 Minor，全部已修：
  1. Major 中点采样未披露 → estimateNote 明示全程按飞行中点采样。
  2. Major 锁定行程本地存完整付费 payload → 锁定只存结论，解锁后 ensureFullBriefing 拉全量缓存。
  3. Major My Trips 绕过免费首查限制 → 记录免费结论所属 trip key，trips/conclusion 双重门控。
  4. Minor 限流 map 全清 → 过期清理+最旧淘汰；航线图数据校验（坐标/等级）；恢复消耗型文案区分；saveTrip 失败单独提示。
- 干净项：manifest 仅 Payment、无 Push 残留、canvas 仅航线图页、付费墙文案、后端校验/降级不出假平稳。
- 待真机：沙盒三档+消耗型重复购/杀 App 重投递、解锁后全量拉取、免费结论门控、付费返回解锁。
