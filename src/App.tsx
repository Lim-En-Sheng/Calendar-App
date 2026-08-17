import { useState } from 'react'
import type { Programme, Session } from './types'
import { initialProgrammes } from './data'
import Calendar from './components/Calendar'
import CreateProgramme from './components/CreateProgramme'
import SessionDetail from './components/SessionDetail'

type View =
  | { name: 'calendar' }
  | { name: 'create' }
  | { name: 'session'; session: Session }

export default function App() {
  const now = new Date()
  const [month, setMonth] = useState(now.getMonth())
  const [year, setYear] = useState(now.getFullYear())
  const [selectedDay, setSelectedDay] = useState(now.getDate())
  const [programmes, setProgrammes] = useState<Programme[]>(initialProgrammes)
  const [view, setView] = useState<View>({ name: 'calendar' })

  const prevMonth = () => {
    setMonth((m) => {
      if (m === 0) {
        setYear((y) => y - 1)
        return 11
      }
      return m - 1
    })
  }

  const nextMonth = () => {
    setMonth((m) => {
      if (m === 11) {
        setYear((y) => y + 1)
        return 0
      }
      return m + 1
    })
  }

  const handleSave = (input: Omit<Programme, 'id' | 'players'>) => {
    setProgrammes((prev) => [
      ...prev,
      {
        ...input,
        id: `p${Date.now()}`,
        players: [],
      },
    ])
    // Jump to the first selected weekday so the coach sees the new sessions.
    const firstDay = input.repeatsOn[0]
    const dayMap: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    }
    const target = dayMap[firstDay] ?? 1
    const d = new Date()
    let diff = (target - d.getDay() + 7) % 7
    if (diff === 0) diff = 7
    const date = new Date(year, month, now.getDate() + diff)
    setSelectedDay(date.getDate())
    setMonth(date.getMonth())
    setYear(date.getFullYear())
  }

  return (
    <div className="phone">
      {view.name === 'calendar' && (
        <Calendar
          programmes={programmes}
          month={month}
          year={year}
          selectedDay={selectedDay}
          onPrevMonth={prevMonth}
          onNextMonth={nextMonth}
          onSelectDay={setSelectedDay}
          onCreate={() => setView({ name: 'create' })}
          onSelectSession={(session) => setView({ name: 'session', session })}
        />
      )}
      {view.name === 'create' && (
        <CreateProgramme
          onBack={() => setView({ name: 'calendar' })}
          onSave={handleSave}
        />
      )}
      {view.name === 'session' && (
        <SessionDetail
          session={view.session}
          onBack={() => setView({ name: 'calendar' })}
          onEdit={() => {
            // For now, editing returns to the calendar; extend as needed.
            setView({ name: 'calendar' })
          }}
        />
      )}
    </div>
  )
}