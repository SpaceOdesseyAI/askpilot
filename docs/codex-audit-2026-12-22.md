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
