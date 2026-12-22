<script>
import { restoreAuto } from './common/iap.js'
import { initReminderTapHandler } from './common/reminders.js'
export default { onLaunch() { initReminderTapHandler() }, onShow() { restoreAuto() } }
</script>
<style>
page { background:#F6F7FA; color:#0B1324; font-family:-apple-system,'SF Pro Text',Helvetica,Arial,sans-serif; }
.card { background:#fff; border-radius:20px; padding:20px; margin:14px 16px; box-shadow:0 2px 14px rgba(11,19,36,.07); }
.btn-primary { background:#0B1324; color:#fff; border-radius:16px; font-size:17px; font-weight:700; padding:15px 0; text-align:center; }
.btn-ghost { background:#fff; color:#0B1324; border:1.5px solid #E5E7EB; border-radius:16px; font-size:16px; font-weight:600; padding:13px 0; text-align:center; }
.muted { color:#6B7280; font-size:13px; line-height:1.5; }
.h1 { font-size:26px; font-weight:800; line-height:1.25; }
</style>
