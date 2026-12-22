'use strict'
// Pilot-style template copy. No token cost, no safety promises.
const LEVELS = ['smooth', 'light', 'moderate']
const WHY = {
  jetstream: 'Your route crosses the edge of a fast high-altitude jet stream here. Where fast and slow air meet, the ride can feel choppy for a while.',
  general: 'Winds at cruising altitude are a little unsettled on this stretch, so some light movement is possible.',
  sigmet: 'An official aviation weather advisory covers part of this stretch, so crews will be expecting some bumpiness here.',
  climb: 'Climbing through the lower atmosphere, where winds change with height, often feels bumpier than cruise.',
  descent: 'Descending through changing wind layers can feel bumpy even on an otherwise calm day.',
  smooth: 'Winds at cruising altitude look settled on this stretch.',
  unknown: 'We could not get reliable turbulence data for this stretch, so we are not guessing a level for it.'
}
const PILOT = {
  smooth: 'Nothing special needed — a normal, relaxed cruise segment.',
  light: 'Pilots typically keep the seatbelt sign on, slow slightly if needed, and may ask air traffic control for a smoother altitude.',
  moderate: 'Pilots will usually change altitude or route slightly to find smoother air, and cabin service may pause until it settles.',
  unknown: 'Crews rely on live reports and onboard weather radar for stretches like this.'
}
const PASSENGER = {
  smooth: 'Relax, stretch when the sign is off, and keep your belt loosely fastened while seated.',
  light: 'Keep your seatbelt fastened, secure loose items, and expect movement like a car on a rough road — uncomfortable, not dangerous.',
  moderate: 'Stay seated with your belt tight, hold hot drinks with care, and remember the aircraft is built and tested for far stronger turbulence than this.',
  unknown: 'Keep your seatbelt fastened while seated, as on any flight.'
}
function segmentText(level, cause) {
  return { why: WHY[cause] || WHY.general, pilotHandling: PILOT[level], passengerTips: PASSENGER[level] }
}
function overallText(route, worst, bumpiestLabel) {
  if (worst === 'smooth') return `Good news: ${route} looks mostly smooth. Expect a calm ride with, at most, brief light movement.`
  if (worst === 'light') return `${route} looks mostly smooth with some light bumpiness, most likely around ${bumpiestLabel}. Nothing unusual — like a car on a slightly rough road.`
  return `${route} should be manageable, with a bumpier stretch around ${bumpiestLabel}. Crews plan for this, and the rest of the flight looks calmer.`
}
module.exports = { LEVELS, segmentText, overallText }
