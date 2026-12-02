import { useState } from 'react'
import { DropdownButton, MenuBar } from '../../components/menu/Menu'
import { isSameMonth, startOfMonth } from './dates'
import {
  CalendarListIcon,
  ContactsIcon,
  DeleteIcon,
  HelpIcon,
  NewAppointmentIcon,
  NewTaskIcon,
  PrintIcon,
  SearchIcon,
  SubscribeIcon,
  TodayIcon,
  ViewIcon,
} from './icons'
import MiniCalendar from './MiniCalendar'
import MonthView from './MonthView'
import './agenda.css'

const CALENDAR_NAME = 'Agenda De Shows'

/**
 * The band's show dates, in a copy of Windows Vista's Calendário do Windows:
 * menu bar and dark blue toolbar on top, then the date and calendars on the
 * left and the month filling the rest. Only the month view exists, as that's
 * all the band needs.
 */
function Agenda({ closeWindow }) {
  // The day the window was opened on; good enough for "today" while it stays open
  const [today] = useState(() => new Date())
  const [shownMonth, setShownMonth] = useState(() => startOfMonth(today))
  const [selectedDay, setSelectedDay] = useState(today)
  const [selectedEventId, setSelectedEventId] = useState(null)
  const [showCalendar, setShowCalendar] = useState(true)

  function selectDay(day) {
    setSelectedDay(day)
    setSelectedEventId(null)
    if (!isSameMonth(day, shownMonth)) setShownMonth(startOfMonth(day))
  }

  function selectEvent(event, day) {
    setSelectedDay(day)
    setSelectedEventId(event.id)
  }

  function goToToday() {
    selectDay(today)
    setShownMonth(startOfMonth(today))
  }

  return (
    <div className="agenda">
      <MenuBar menus={buildMenus({ goToToday, closeWindow })} inertMenusOpen />

      {/* Only Hoje and the view menu work; the rest is greyed out, as in the menus */}
      <div className="agenda-toolbar">
        <ToolbarButton icon={<NewAppointmentIcon />} label="Novo Compromisso" />
        <ToolbarButton icon={<NewTaskIcon />} label="Nova Tarefa" />
        <ToolbarButton icon={<DeleteIcon />} label="Excluir" />
        <ToolbarButton icon={<TodayIcon />} label="Hoje" onClick={goToToday} />
        <DropdownButton className="agenda-toolbar-button" title="Modo de Exibição" items={VIEW_ITEMS}>
          <ViewIcon />
          <span className="agenda-toolbar-label">Modo de Exibição</span>
          <span className="agenda-dropdown-arrow light" />
        </DropdownButton>
        <ToolbarButton icon={<SubscribeIcon />} label="Assinar" />
        <ToolbarButton icon={<PrintIcon />} label="Imprimir" />
        <ToolbarButton icon={<ContactsIcon />} title="Contatos do Windows" />
        <ToolbarButton icon={<HelpIcon />} title="Ajuda" />

        <div className="agenda-search disabled">
          <input type="search" placeholder="Pesquisar..." aria-label="Pesquisar" disabled />
          <SearchIcon />
          <span className="agenda-search-divider" />
          <span className="agenda-dropdown-arrow" />
        </div>
      </div>

      <div className="agenda-body">
        <aside className="agenda-pane agenda-navigation">
          <div className="agenda-pane-header">Data</div>
          <MiniCalendar
            month={shownMonth}
            today={today}
            selectedDay={selectedDay}
            onSelectDay={selectDay}
            onChangeMonth={setShownMonth}
          />

          <div className="agenda-pane-header">Calendários</div>
          <div className="agenda-list agenda-calendars">
            <label className="agenda-list-item">
              <input type="checkbox" checked={showCalendar} onChange={(event) => setShowCalendar(event.target.checked)} />
              <CalendarListIcon />
              <span>{CALENDAR_NAME}</span>
            </label>
          </div>
        </aside>

        <main className={`agenda-main ${showCalendar ? '' : 'hide-events'}`}>
          <MonthView
            month={shownMonth}
            today={today}
            selectedDay={selectedDay}
            selectedEventId={selectedEventId}
            onSelectDay={selectDay}
            onSelectEvent={selectEvent}
          />
        </main>
      </div>
    </div>
  )
}

// A toolbar button: icon and optional label. `title` alone is for the icon-only ones.
// Buttons without an action are greyed out.
function ToolbarButton({ icon, label, title, onClick }) {
  return (
    <button type="button" className="agenda-toolbar-button" title={title ?? label} aria-label={title ?? label} onClick={onClick} disabled={!onClick}>
      {icon}
      {label && <span className="agenda-toolbar-label">{label}</span>}
    </button>
  )
}

// Only the month view exists; the others are greyed out
const VIEW_ITEMS = [
  { label: 'Dia' },
  { label: 'Semana de Trabalho' },
  { label: 'Semana' },
  { label: 'Mês', checked: true, action: () => {} },
  { separator: true },
  { label: 'Painel de Navegação' },
  { label: 'Painel de Detalhes' },
]

/*
 * The menu bar of the Portuguese Windows Calendar. As in the other apps,
 * only what works here is enabled; the rest is greyed out.
 */
function buildMenus({ goToToday, closeWindow }) {
  return [
    {
      label: 'Arquivo',
      items: [
        { label: 'Novo Compromisso', shortcut: 'Ctrl+N' },
        { label: 'Nova Tarefa', shortcut: 'Ctrl+T' },
        { label: 'Novo Calendário' },
        { label: 'Novo Grupo de Calendários' },
        { separator: true },
        { label: 'Importar...' },
        { label: 'Exportar...' },
        { separator: true },
        { label: 'Imprimir...', shortcut: 'Ctrl+P' },
        { separator: true },
        { label: 'Sair', action: closeWindow },
      ],
    },
    {
      label: 'Editar',
      items: [
        { label: 'Recortar', shortcut: 'Ctrl+X' },
        { label: 'Copiar', shortcut: 'Ctrl+C' },
        { label: 'Colar', shortcut: 'Ctrl+V' },
        { label: 'Excluir', shortcut: 'Del' },
      ],
    },
    {
      label: 'Exibir',
      items: [
        { label: 'Hoje', shortcut: 'Ctrl+Shift+T', action: goToToday },
        { separator: true },
        ...VIEW_ITEMS,
      ],
    },
    {
      label: 'Compartilhar',
      items: [{ label: 'Publicar...' }, { label: 'Assinar...' }, { label: 'Enviar por Email...' }],
    },
    {
      label: 'Ajuda',
      items: [{ label: 'Ajuda e Suporte do Windows', shortcut: 'F1' }],
    },
  ]
}

export default Agenda
