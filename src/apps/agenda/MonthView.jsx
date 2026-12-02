import { isSameDay, isSameMonth, monthGridDays, monthTitle, WEEKDAY_NAMES, WEEKDAY_SHORT_NAMES } from './dates'
import { eventsOn } from './events'

/**
 * The big month grid in the middle: the month's name, the weekday names,
 * then six weeks of day cells with their appointments as bars.
 */
function MonthView({ month, today, selectedDay, selectedEventId, onSelectDay, onSelectEvent }) {
  const days = monthGridDays(month)

  return (
    <div className="agenda-month">
      <div className="agenda-month-title">{monthTitle(month)}</div>
      <div className="agenda-weekdays">
        {WEEKDAY_NAMES.map((name, index) => (
          <div key={name} className="agenda-weekday">
            {/* The full name when there's room, "seg" and the like when the window is narrow */}
            <span className="full">{name}</span>
            <span className="short">{WEEKDAY_SHORT_NAMES[index]}</span>
          </div>
        ))}
      </div>
      <div className="agenda-weeks">
        {Array.from({ length: 6 }, (_, week) => (
          <div key={week} className="agenda-week">
            {days.slice(week * 7, week * 7 + 7).map((day) => (
              <DayCell
                key={day.toISOString()}
                day={day}
                inMonth={isSameMonth(day, month)}
                isToday={isSameDay(day, today)}
                isSelected={selectedEventId === null && isSameDay(day, selectedDay)}
                selectedEventId={selectedEventId}
                onSelectDay={onSelectDay}
                onSelectEvent={onSelectEvent}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function DayCell({ day, inMonth, isToday, isSelected, selectedEventId, onSelectDay, onSelectEvent }) {
  const classes = ['agenda-day', inMonth ? '' : 'other-month', isSelected ? 'selected' : '']

  return (
    <div className={classes.join(' ')} onPointerDown={() => onSelectDay(day)}>
      <span className={`agenda-day-number ${isToday ? 'today' : ''}`}>{day.getDate()}</span>
      {eventsOn(day).map((event) => (
        <button
          key={event.id}
          type="button"
          className={`agenda-event ${selectedEventId === event.id ? 'selected' : ''}`}
          title={`${event.title}\n${event.place}`}
          onPointerDown={(pointerEvent) => {
            // Selecting the appointment shouldn't also select the day under it
            pointerEvent.stopPropagation()
            onSelectEvent(event, day)
          }}
        >
          {event.title}
        </button>
      ))}
    </div>
  )
}

export default MonthView
