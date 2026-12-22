// AskPilot config. App ID 6850532911, bundle com.yuchetech.askpilot,
// IAPs created in ASC 2026-12-22 (Ready to Submit, Family Sharing off, no trial).
export const BUNDLE_ID = 'com.yuchetech.askpilot'
export const PRODUCT_IDS = {
  single: 'askpilot.briefing.credit', // consumable $4.99, buy once use once, repeatable
  weekly: 'askpilot.pro.weekly',      // auto-renewable $6.99/week, no trial
  yearly: 'askpilot.pro.yearly'       // auto-renewable $19.99/year, Best Value
}
// Backend NOT deployed yet — deployment target pending confirmation.
// Fill in after deploy, e.g. 'https://ykp.yuchetech.com/askpilot/api'.
// Empty = briefing fetch disabled with a visible message (no fake data).
export const API_BASE = ''
export const TERMS_URL = 'https://ykp.yuchetech.com/askpilot/terms.html'
export const PRIVACY_URL = 'https://ykp.yuchetech.com/askpilot/privacy.html'
export const SUPPORT_URL = 'https://ykp.yuchetech.com/askpilot/support.html'
