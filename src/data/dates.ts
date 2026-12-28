const DAY = 24 * 60 * 60 * 1000

const parts = (iso: string) => {
  const date = new Date(`${iso}T12:00:00Z`)
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'UTC' }).format(date)
  return {
    weekday: part({ weekday: 'short' }),
    day: part({ day: 'numeric' }),
    month: part({ month: 'short' }),
    monthLong: part({ month: 'long' }),
  }
}

/** One date in every form the screens need. */
export function describeDate(iso: string) {
  const { weekday, day, month, monthLong } = parts(iso)
  return {
    weekday, day, month,
    short: `${weekday} ${day} ${month}`,
    withMonth: `${weekday} ${day} ${monthLong}`,
  }
}

export function daysBefore(iso: string, days: number) {
  return new Date(Date.parse(`${iso}T12:00:00Z`) - days * DAY).toISOString().slice(0, 10)
}

/**
 * The dates on "Step 1", as drawn. `free` is how many of the two dots are lit.
 * TODO(decision): what the dots count, and "2 dates left" when four can be picked, are open.
 */
export const bookable: { date: string; free: 0 | 1 | 2 }[] = [
  { date: '2027-03-13', free: 2 },
  { date: '2027-03-14', free: 1 },
  { date: '2027-03-20', free: 0 },
  { date: '2027-03-21', free: 2 },
  { date: '2027-03-27', free: 2 },
]

/** TODO(decision): friends have until 4 days before, which gives the Tue 9 Mar drawn in Figma. */
export const DEADLINE_DAYS = 4
