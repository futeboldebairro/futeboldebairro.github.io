import { SHOWS } from '../bairrolog/shows'
import { isSameDay } from './dates'

/*
 * The appointments on the calendar. For now they're the shows that already
 * have photos on Bairrolog (src/assets/fotos/<n>/info.json); upcoming dates will join
 * them later. All of them are all-day appointments.
 */
export const EVENTS = SHOWS.map((show) => ({
  id: `show-${show.id}`,
  title: show.title,
  place: show.place,
  date: show.date,
})).sort((a, b) => a.date - b.date)

export function eventsOn(day) {
  return EVENTS.filter((event) => isSameDay(event.date, day))
}
