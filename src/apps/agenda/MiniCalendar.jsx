import { addMonths, isSameDay, isSameMonth, monthGridDays, monthTitle, WEEKDAY_LETTERS } from './dates'
import { eventsOn } from './events'

/**
 * The small month in the "Data" pane. Days with appointments are bold,
 * today has a box around it and the selected day is highlighted.
 * Clicking a day selects it (and shows its month in the big view).
 */
function MiniCalendar({ month, today, selectedDay, onSelectDay, onChangeMonth }) {
  const days = monthGridDays(month)

  return (
    <div className="agenda-mini">
      <div className="agenda-mini-header">
        <button type="button" className="agenda-mini-arrow previous" aria-label="Mês anterior" onClick={() => onChangeMonth(addMonths(month, -1))} />
        <span className="agenda-mini-title">{monthTitle(month)}</span>
        <button type="button" className="agenda-mini-arrow next" aria-label="Próximo mês" onClick={() => onChangeMonth(addMonths(month, 1))} />
      </div>
      <table className="agenda-mini-grid">
        <thead>
          <tr>
            {WEEKDAY_LETTERS.map((letter, index) => (
              <th key={index}>{letter}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 6 }, (_, week) => (
            <tr key={week}>
              {days.slice(week * 7, week * 7 + 7).map((day) => {
                const classes = [
                  isSameMonth(day, month) ? '' : 'other-month',
                  eventsOn(day).length > 0 ? 'has-events' : '',
                  isSameDay(day, today) ? 'today' : '',
                  isSameDay(day, selectedDay) ? 'selected' : '',
                ]
                return (
                  <td key={day.toISOString()}>
                    <button type="button" className={classes.join(' ')} onClick={() => onSelectDay(day)}>
                      {day.getDate()}
                    </button>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default MiniCalendar
