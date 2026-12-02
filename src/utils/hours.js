import { BUSINESS } from '../data/business'

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

// Current day/hour in India, regardless of the visitor's own timezone.
function nowInIST() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const get = (t) => parts.find((p) => p.type === t)?.value
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

export function getOpenStatus() {
  const { open, close, closedDay } = BUSINESS.hours
  const { day, minutes } = nowInIST()
  const isOpenDay = day !== closedDay
  if (isOpenDay && minutes >= open * 60 && minutes < close * 60) {
    return { open: true, label: 'Open now', detail: 'Closes 10:00 PM' }
  }
  // Find the next opening.
  let next = day
  let offset = 0
  if (!isOpenDay || minutes >= close * 60) {
    do {
      next = (next + 1) % 7
      offset++
    } while (next === closedDay)
  }
  const when = offset === 0 ? 'today' : offset === 1 ? 'tomorrow' : DAYS[next]
  return {
    open: false,
    label: day === closedDay ? 'Closed today (Thursday)' : 'Closed now',
    detail: `Opens 11:00 AM ${when}`,
  }
}

export const WEEK = DAYS.map((d, i) => ({
  day: d,
  closed: i === BUSINESS.hours.closedDay,
  index: i,
}))
  // Monday first
  .sort((a, b) => ((a.index + 6) % 7) - ((b.index + 6) % 7))

export const todayIndexIST = () => nowInIST().day
