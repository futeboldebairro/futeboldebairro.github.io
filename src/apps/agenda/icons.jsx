/*
 * The 16px toolbar icons of Windows Calendar, redrawn as small SVGs.
 */

const SIZE = { width: 16, height: 16, viewBox: '0 0 16 16', 'aria-hidden': true }

// A page of the calendar: blue header band over a grid
export function CalendarIcon() {
  return (
    <svg {...SIZE}>
      <rect x="1.5" y="2.5" width="13" height="12" fill="#fff" stroke="#5a7fa8" />
      <rect x="2" y="3" width="12" height="3" fill="#4a86c8" />
      <path d="M2 9h12M2 12h12M5.5 6v8M8.5 6v8M11.5 6v8" stroke="#a9bfd6" />
    </svg>
  )
}

// The same page with a green plus: a new appointment
export function NewAppointmentIcon() {
  return (
    <svg {...SIZE}>
      <rect x="0.5" y="2.5" width="12" height="11" fill="#fff" stroke="#5a7fa8" />
      <rect x="1" y="3" width="11" height="3" fill="#4a86c8" />
      <path d="M1 9h11M4.5 6v7M8.5 6v7" stroke="#a9bfd6" />
      <path d="M12 8v7M8.5 11.5h7" stroke="#1d7a12" strokeWidth="3" />
      <path d="M12 8.8v5.4M9.3 11.5h5.4" stroke="#7fd65f" strokeWidth="1.4" />
    </svg>
  )
}

// A check box with a red tick
export function NewTaskIcon() {
  return (
    <svg {...SIZE}>
      <rect x="1.5" y="2.5" width="11" height="11" rx="1" fill="#fff" stroke="#6f87a3" />
      <path d="M4 7.5l2.5 3L14 1.5" fill="none" stroke="#d23b1e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function DeleteIcon() {
  return (
    <svg {...SIZE}>
      <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

// A calendar page with today's square marked
export function TodayIcon() {
  return (
    <svg {...SIZE}>
      <rect x="1.5" y="2.5" width="13" height="12" fill="#fff" stroke="#5a7fa8" />
      <rect x="2" y="3" width="12" height="3" fill="#4a86c8" />
      <path d="M2 9h12M2 12h12M5.5 6v8M8.5 6v8M11.5 6v8" stroke="#a9bfd6" />
      <rect x="8.5" y="9" width="3" height="3" fill="#f0a030" />
    </svg>
  )
}

// A page of rows in orange: the view menu
export function ViewIcon() {
  return (
    <svg {...SIZE}>
      <rect x="1.5" y="2.5" width="13" height="12" fill="#fff8ec" stroke="#c07a26" />
      <rect x="2" y="3" width="12" height="3" fill="#f0a030" />
      <path d="M2 9h12M2 12h12M5.5 6v8M8.5 6v8M11.5 6v8" stroke="#e3c08e" />
    </svg>
  )
}

// A calendar page with a green arrow coming in
export function SubscribeIcon() {
  return (
    <svg {...SIZE}>
      <rect x="3.5" y="1.5" width="11" height="12" fill="#fff" stroke="#5a7fa8" />
      <rect x="4" y="2" width="10" height="3" fill="#2f9a3a" />
      <path d="M4 8h10M4 11h10M7.5 5v8M10.5 5v8" stroke="#a9bfd6" />
      <path d="M1 12.5h5M4 10l2.5 2.5L4 15" fill="none" stroke="#1d7a12" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function PrintIcon() {
  return (
    <svg {...SIZE}>
      <rect x="4.5" y="1.5" width="7" height="5" fill="#fff" stroke="#8a8a8a" />
      <rect x="1.5" y="6.5" width="13" height="6" rx="1" fill="#d7dbe0" stroke="#6e737a" />
      <rect x="4.5" y="10.5" width="7" height="4" fill="#fff" stroke="#8a8a8a" />
      <circle cx="12.5" cy="8.5" r="0.8" fill="#3c9c3c" />
    </svg>
  )
}

// A contact card: Windows Contacts
export function ContactsIcon() {
  return (
    <svg {...SIZE}>
      <rect x="1.5" y="3.5" width="13" height="9" rx="1" fill="#eef6ec" stroke="#6b8f63" />
      <circle cx="5.5" cy="7" r="1.6" fill="#4b7fbf" />
      <path d="M3 11c0.5-1.8 4.5-1.8 5 0" fill="#4b7fbf" />
      <path d="M9.5 6.5h3.5M9.5 8.5h3.5M9.5 10.5h2" stroke="#6b8f63" />
    </svg>
  )
}

// The round blue help button
export function HelpIcon() {
  return (
    <svg {...SIZE}>
      <circle cx="8" cy="8" r="6.5" fill="#2a6fc9" stroke="#fff" strokeOpacity="0.85" />
      <path d="M6 6.3a2 2 0 1 1 2.6 1.9c-0.5 0.2-0.6 0.5-0.6 1.1" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="8" cy="11.4" r="0.9" fill="#fff" />
    </svg>
  )
}

export function SearchIcon() {
  return (
    <svg {...SIZE}>
      <circle cx="9.5" cy="6.5" r="4" fill="none" stroke="#3e5f86" strokeWidth="1.6" />
      <path d="M6.5 9.5L2 14" stroke="#3e5f86" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

// The small calendar shown next to each calendar in the "Calendários" list
export function CalendarListIcon() {
  return (
    <svg {...SIZE}>
      <rect x="1.5" y="2.5" width="13" height="11" fill="#fff" stroke="#7f8fa3" />
      <path d="M2 5.5h12M2 8.5h12M2 11h12M5.5 3v10M8.5 3v10M11.5 3v10" stroke="#b9c4d2" />
    </svg>
  )
}
