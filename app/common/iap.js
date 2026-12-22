import { PRODUCT_IDS } from './config.js'
import { clearExpiredPro, getProState, grantSingleOnce, isPro, setPro } from './store.js'

// Built-in appleiap channel, adapted from TonePurge's audited IAP code
// (2026-12-16 P0/P1 fixes). Lessons carried over:
// - transaction product id lives at transaction.payment.productid
// - manualFinishTransaction so nothing auto-finishes before validation
// - fail-closed: unknown/mismatched/invalid transactions never grant Pro
//   and stay unfinished so Restore can retry them
// - checkout gated on Apple returning ALL localized prices
// Plans: single-flight consumable (one credit: unlocks one trip key, or
// saved as a credit when bought without a trip; repeatable, not restorable)
// + weekly/yearly auto-renewable subscriptions (same group, no trial).
const DAY_MS = 86400000
const AUTO_RESTORE_INTERVAL_MS = 6 * 60 * 60 * 1000
const AUTO_RESTORE_KEY = 'ap_last_auto_restore_at'

let channel = null
let restorePromise = null
let purchasePromise = null

export function getChannel() {
  return new Promise((resolve) => {
    if (channel) return resolve(channel)
    uni.getProvider({
      service: 'payment',
      success: (res) => {
        channel = (res.providers || []).find(p => p.id === 'appleiap') || null
        resolve(channel)
      },
      fail: () => resolve(null)
    })
  })
}

function formatPrice(product) {
  if (!product || product.price === undefined || product.price === null || product.price === '') return ''
  // Already-localized string from Apple (e.g. "$9.99"): only trust it when
  // it carries both a digit and a currency symbol/code, else fail closed.
  if (typeof product.price === 'string' && /\d/.test(product.price) &&
      /[$€£¥₹₽₩]|\b[A-Z]{3}\b/.test(product.price)) return product.price

  const amount = Number(product.price)
  if (!isFinite(amount)) return ''

  const local = String(product.pricelocal || '')
  const currencyMatch = local.match(/currency=([A-Z]{3})/i)
  // Fail closed: without Apple's pricelocal currency we cannot know what
  // currency the numeric price is in. Never guess USD/en-US — returning ''
  // leaves the price as '—', so loadProducts reports ready=false and the
  // paywall keeps checkout disabled until both localized prices load.
  if (!currencyMatch) return ''
  const currency = currencyMatch[1].toUpperCase()
  const localeMatch = local.match(/^([a-z]{2,3})[_-]([A-Z]{2})/)
  if (!localeMatch) return `${currency} ${amount.toFixed(2)}`
  const locale = `${localeMatch[1]}-${localeMatch[2]}`

  try {
    return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount)
  } catch (e) {
    return `${currency} ${amount.toFixed(2)}`
  }
}

export async function loadProducts() {
  const prices = { single: '—', weekly: '—', yearly: '—' }
  const ch = await getChannel()
  if (!ch || !ch.requestProduct) return { prices, ready: false, missing: Object.keys(PRODUCT_IDS) }

  return new Promise((resolve) => {
    let settled = false
    const finish = (result) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      resolve(result)
    }
    const timer = setTimeout(() => {
      finish({ prices, ready: false, missing: Object.keys(PRODUCT_IDS).filter(k => prices[k] === '—') })
    }, 5000)

    try {
    ch.requestProduct(Object.values(PRODUCT_IDS), (res) => {
      ;(res || []).forEach(p => {
        const key = Object.keys(PRODUCT_IDS).find(k => PRODUCT_IDS[k] === p.productid)
        const formatted = formatPrice(p)
        if (key && formatted) prices[key] = formatted
      })
      const missing = Object.keys(PRODUCT_IDS).filter(k => prices[k] === '—')
      console.info('[AskPilot IAP] products', (res || []).map(p => ({
        productid: p.productid,
        price: p.price,
        pricelocal: p.pricelocal
      })))
      finish({ prices, ready: missing.length === 0, missing })
    }, () => finish({ prices, ready: false, missing: Object.keys(PRODUCT_IDS) }))
    } catch (e) { finish({ prices, ready: false, missing: Object.keys(PRODUCT_IDS) }) }
  })
}

function productIdOf(transaction) {
  if (!transaction) return ''
  const payment = transaction.payment || {}
  return payment.productid || payment.productId || transaction.productid || transaction.productId || ''
}

function parseTransactionDate(value) {
  if (value instanceof Date) return value.getTime()
  if (typeof value === 'number') return value < 100000000000 ? value * 1000 : value
  if (!value) return NaN

  const text = String(value).trim()
  const match = text.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})/)
  if (match) {
    // uni-app documents dates such as "2022-01-01 08:00:00" with no timezone.
    // Sandbox logs must confirm the timezone convention on a real device.
    return new Date(
      Number(match[1]), Number(match[2]) - 1, Number(match[3]),
      Number(match[4]), Number(match[5]), Number(match[6])
    ).getTime()
  }
  return new Date(text).getTime()
}

function expiryFor(plan, transactionTs) {
  if (plan === 'single') return Infinity // consumable credit, no expiry; excluded from Pro restore
  if (plan === 'yearly') return transactionTs + 365 * DAY_MS
  return transactionTs + 7 * DAY_MS // weekly, no trial
}

function validateTransaction(transaction, expectedPlan, allowRestoredState) {
  const productId = productIdOf(transaction)
  const plan = Object.keys(PRODUCT_IDS).find(k => PRODUCT_IDS[k] === productId)
  const state = transaction && transaction.transactionState
  const validStates = allowRestoredState ? ['1', '3'] : ['1']
  const ts = parseTransactionDate(transaction && transaction.transactionDate)
  const now = Date.now()

  const parsed = {
    transaction,
    productId,
    plan,
    state,
    ts,
    exp: plan ? expiryFor(plan, ts) : NaN,
    valid: false,
    reason: ''
  }

  if (!plan) parsed.reason = 'unknown-product'
  else if (expectedPlan && plan !== expectedPlan) parsed.reason = 'product-mismatch'
  // NOTE (real-device must-test): a missing transactionState is currently
  // tolerated. Do not tighten this to require a state until sandbox logs
  // on a real device confirm purchase/restore callbacks always carry
  // transactionState — otherwise valid purchases could be rejected.
  else if (state !== undefined && state !== null && state !== '' && !validStates.includes(String(state))) parsed.reason = 'invalid-state'
  else if (!transaction.transactionIdentifier) parsed.reason = 'missing-transaction-id'
  else if (!transaction.transactionReceipt) parsed.reason = 'missing-receipt'
  else if (plan !== 'single' && !isFinite(ts)) parsed.reason = 'missing-transaction-date'
  else if (plan !== 'single' && ts > now + DAY_MS) parsed.reason = 'future-transaction-date'
  else parsed.valid = true

  console.info('[AskPilot IAP] transaction', {
    productId,
    plan: plan || '',
    transactionState: state,
    transactionDate: transaction && transaction.transactionDate,
    transactionIdentifier: transaction && transaction.transactionIdentifier,
    hasReceipt: !!(transaction && transaction.transactionReceipt),
    valid: parsed.valid,
    reason: parsed.reason
  })
  return parsed
}

function finishTransaction(ch, transaction) {
  // A failed finish leaves the transaction unfinished, so it reappears on
  // the next Restore and is re-processed idempotently (entitlement is
  // already written before finish is attempted). Log every failure path
  // so sandbox/real-device logs can tell timeout from channel errors.
  const logFailure = (reason, err) => console.warn('[AskPilot IAP] finishTransaction failed', {
    reason,
    productId: productIdOf(transaction),
    transactionIdentifier: transaction && transaction.transactionIdentifier,
    errMsg: (err && (err.errMsg || err.message)) || ''
  })
  if (!ch || !ch.finishTransaction) {
    logFailure('channel-unavailable')
    return Promise.resolve(false)
  }
  return new Promise((resolve) => {
    let settled = false
    const done = (ok) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      resolve(ok)
    }
    const timer = setTimeout(() => { logFailure('timeout'); done(false) }, 3000)
    try {
      ch.finishTransaction(transaction, () => done(true), (err) => { logFailure('channel-error', err); done(false) })
    } catch (e) {
      logFailure('exception', e)
      done(false)
    }
  })
}

export function purchase(plan, tripKey) {
  if (purchasePromise) return purchasePromise
  if (!PRODUCT_IDS[plan]) return Promise.reject(new Error('Unknown product.'))
  // Single can be bought without a trip (Xin 2026-12-22): it grants one
  // briefing credit, auto-applied to the next flight check.

  purchasePromise = (async () => {
    const ch = await getChannel()
    if (!ch) throw new Error('Payments unavailable on this device.')

    return new Promise((resolve, reject) => {
      uni.requestPayment({
        provider: 'appleiap',
        orderInfo: {
          productid: PRODUCT_IDS[plan],
          // Required so the transaction is not auto-finished before the
          // client has validated it and written the entitlement.
          manualFinishTransaction: true
        },
        success: async (res) => {
          // Any throw here must reject the outer promise, otherwise the
          // paywall stays busy forever on an unhandled rejection.
          try {
            const parsed = validateTransaction(res, plan, false)
            if (!parsed.valid) {
              // Fail closed and do not finish: the unfinished transaction can
              // be retried through Restore Purchases after the cause is fixed.
              const err = new Error('Purchase verification failed. Please use Restore Purchases.')
              err.code = parsed.reason
              return reject(err)
            }
            if (plan === 'single') grantSingleOnce(res.transactionIdentifier, tripKey)
            else setPro(true, plan, parsed.ts)
            await finishTransaction(ch, res)
            resolve(res)
          } catch (e) { reject(e) }
        },
        fail: (err) => reject(err)
      })
    })
  })()

  return purchasePromise.finally(() => { purchasePromise = null })
}

async function restoreOnce() {
  const ch = await getChannel()
  if (!ch || !ch.restoreCompletedTransactions) {
    const err = new Error('Restore unavailable on this device.')
    err.code = 'restore-unavailable'
    throw err
  }

  const transactions = await new Promise((resolve, reject) => {
    ch.restoreCompletedTransactions({ manualFinishTransaction: true }, resolve, reject)
  })

  const parsedTransactions = (transactions || []).map(t => validateTransaction(t, null, true))
  const processed = parsedTransactions.filter(t => t.valid)
  const ownedTransactions = processed.filter(t => t.plan !== 'single' && t.exp > Date.now())
  const best = ownedTransactions.reduce((winner, item) => (!winner || item.exp > winner.exp ? item : winner), null)

  // Consumable credits are not restorable purchases, BUT an unfinished
  // consumable transaction (app kill / finish failure after payment) is
  // redelivered here and must grant its credit before being finished —
  // otherwise the user paid and loses the briefing. grantSingleOnce makes
  // this idempotent against the original purchase callback.
  const restoredSingles = processed.filter(t => t.plan === 'single' &&
    grantSingleOnce(t.transaction.transactionIdentifier, null))
  if (best) {
    setPro(true, best.plan, best.ts)
  } else {
    // A successful restore with no valid entitlement is not treated as an
    // authoritative account-wide revocation: uni-app describes this API as
    // returning paid, unfinished transactions. Retain an unexpired local
    // entitlement, but clear an already-expired subscription marker.
    clearExpiredPro()
  }

  // Only finish known transactions that were successfully processed.
  await Promise.all(processed.map(t => finishTransaction(ch, t.transaction)))

  return {
    status: (best || restoredSingles.length) ? 'owned' : 'none',
    owned: !!best || restoredSingles.length > 0,
    singleCredits: restoredSingles.length,
    plan: best ? best.plan : '',
    transactionCount: parsedTransactions.length,
    processedCount: processed.length,
    invalidCount: parsedTransactions.length - processed.length
  }
}

export function restoreDetailed() {
  if (restorePromise) return restorePromise
  restorePromise = restoreOnce().finally(() => { restorePromise = null })
  return restorePromise
}

export async function restore() {
  const result = await restoreDetailed()
  return result.owned
}

// Real-device must-test: weekly renewal recovery. restoreAuto is throttled
// to one attempt per 6h (unless local expiry was crossed since the last
// attempt), so confirm on a real device how long after a sandbox renewal
// Pro is restored when the app is reopened, and that the delay is acceptable.
export async function restoreAuto() {
  if (purchasePromise || restorePromise) return { status: 'skipped', owned: isPro() }

  const state = getProState()
  if (!state.hasProMarker || isPro()) return { status: 'skipped', owned: isPro() }

  const now = Date.now()
  const lastAttempt = Number(uni.getStorageSync(AUTO_RESTORE_KEY) || 0)
  const expiryCrossedSinceLastAttempt = state.expiry > lastAttempt && state.expiry <= now
  if (lastAttempt && now - lastAttempt < AUTO_RESTORE_INTERVAL_MS && !expiryCrossedSinceLastAttempt) {
    return { status: 'throttled', owned: false }
  }

  uni.setStorageSync(AUTO_RESTORE_KEY, now)
  try {
    return await restoreDetailed()
  } catch (e) {
    // Automatic restore must never clear entitlement or interrupt the user.
    return { status: 'error', owned: false, error: e }
  }
}
