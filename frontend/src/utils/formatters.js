const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]
const MONTHS_LONG = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

export function formatCurrency(value) {
  return `EGP ${Number(value).toLocaleString('en-US')}`
}

export function formatPriceRange(min, max) {
  return `${Number(min).toLocaleString('en-US')} - ${Number(max).toLocaleString('en-US')}`
}

export function formatEventDate(isoDate, time = '08:00 PM') {
  const [year, month, day] = isoDate.split('-')
  const monthName = MONTHS[Number(month) - 1]
  return `${monthName} ${Number(day)} • ${time}`
}

export function formatShowingRange(start, end, total) {
  return `Showing ${start} to ${end} of ${total} total live performances`
}

export function formatLongDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number)
  return `${MONTHS_LONG[month - 1]} ${day}, ${year}`
}

export function parseClock(time) {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/.exec(time ?? '')
  if (!match) return { hours: 20, minutes: 0, period: 'PM' }
  let hours = Number(match[1]) % 12
  if (match[3] === 'PM') hours += 12
  return { hours, minutes: Number(match[2]), period: match[3] }
}

export function shiftClockTime(time, hoursToAdd) {
  const { hours, minutes } = parseClock(time)
  const shifted = (hours + hoursToAdd + 24) % 24
  const period = shifted >= 12 ? 'PM' : 'AM'
  const displayHour = shifted % 12 === 0 ? 12 : shifted % 12
  return `${String(displayHour).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${period}`
}

export function toIsoClock(time) {
  const { hours, minutes } = parseClock(time)
  return `${String(hours).padStart(2, '0')}${String(minutes).padStart(2, '0')}00`
}

export function parsePriceBounds(priceValue) {
  const numbers = (priceValue?.match(/\d[\d,]*/g) ?? []).map((value) =>
    Number(value.replace(/,/g, '')),
  )
  const min = numbers[0] ?? 0
  return [min, numbers[1] ?? min]
}
