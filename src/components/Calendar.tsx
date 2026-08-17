import type { Programme, Session } from '../types'
import {
  isoDate,
  monthDays,
  sessionsForDay,
  spotsFull,
  spotsLabel,
  startOfMonth,
} from '../dates'
import { ChevronLeft, ChevronRight, Plus } from './Icons'

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

interface CalendarProps {
  programmes: Programme[]
  month: number
  year: number
  selectedDay: number
  onPrevMonth: () => void
  onNextMonth: () => void
  onSelectDay: (day: number) => void
  onCreate: () => void
  onSelectSession: (session: Session) => void
}

function hasSessions(programmes: Programme[], year: number, month: number, day: number): boolean {
  return sessionsForDay(programmes, year, month, day).length > 0
}

export default function Calendar({
  programmes,
  month,
  year,
  selectedDay,
  onPrevMonth,
  onNextMonth,
  onSelectDay,
  onCreate,
  onSelectSession,
}: CalendarProps) {
  const total = monthDays(year, month)
  const first = startOfMonth(year, month)
  const offset = first.getDay() // 0 = Sunday
  const todayIso = isoDate(new Date().getFullYear(), new Date().getMonth() + 1, new Date().getDate())
  const monthName = first.toLocaleString('en-US', { month: 'long' })

  const todaySessions = sessionsForDay(programmes, year, month, selectedDay)

  const days: (number | null)[] = []
  for (let i = 0; i < offset; i++) days.push(null)
  for (let d = 1; d <= total; d++) days.push(d)

  const isToday = (d: number) =>
    isoDate(year, month + 1, d) === todayIso

  return (
    <div className="app">
      <div className="status-bar">9:41</div>
      <div className="header">
        <h1 className="header-title">My Schedule</h1>
        <button className="add-btn" onClick={onCreate} aria-label="Add programme">
          <Plus />
        </button>
      </div>

      <div className="month-nav">
        <button className="chevron-btn" onClick={onPrevMonth} aria-label="Previous month">
          <ChevronLeft />
        </button>
        <span className="month-label">{monthName} {year}</span>
        <button className="chevron-btn" onClick={onNextMonth} aria-label="Next month">
          <ChevronRight />
        </button>
      </div>

      <div className="calendar-grid">
        <div className="weekday-row">
          {WEEKDAYS.map((w, i) => (
            <span key={i} className="weekday">{w}</span>
          ))}
        </div>
        <div className="day-grid">
          {days.map((d, i) =>
            d === null ? (
              <div key={`empty-${i}`} className="day-cell" />
            ) : (
              <div key={d} className="day-cell">
                <button
                  className={`day-num${isToday(d) ? ' today' : ''}${d === selectedDay ? ' selected' : ''}`}
                  onClick={() => onSelectDay(d)}
                >
                  {d}
                </button>
                {hasSessions(programmes, year, month, d) && (
                  <span
                    className={`session-dot${d === selectedDay ? ' selected-dot' : ''}`}
                  />
                )}
              </div>
            ),
          )}
        </div>
      </div>

      <h2 className="section-title">
        {selectedDay === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear()
          ? "Today's Sessions"
          : `${selectedDay} ${monthName}`}
      </h2>

      <div className="sessions-list">
        {todaySessions.length === 0 && (
          <div className="empty-state">
            <h3>No sessions</h3>
            <p>Tap + to add a programme for this day.</p>
          </div>
        )}
        {todaySessions.map((s) => {
          const full = spotsFull(s.programme)
          return (
            <button
              key={s.id}
              className="session-card"
              onClick={() => onSelectSession(s)}
            >
              <div className="session-card-top">
                <span className="time-chip">{s.programme.startTime}</span>
                <div>
                  <p className="session-title">{s.programme.name}</p>
                  <p className="session-meta">
                    Ages {s.programme.ageGroup} • {s.programme.court}
                  </p>
                </div>
                <div className="session-right">
                  <span className={`spots${full ? ' full' : ' open'}`}>
                    {spotsLabel(s.programme)}
                  </span>
                </div>
              </div>
              <div className="capacity-bar">
                <div
                  className={`capacity-fill${full ? ' full' : ''}`}
                  style={{
                    width: `${Math.min(100, (s.programme.players.length / s.programme.maxPlayers) * 100)}%`,
                  }}
                />
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}