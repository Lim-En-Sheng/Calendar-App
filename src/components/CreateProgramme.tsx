import { useState } from 'react'
import type { DayOfWeek, Programme } from '../types'
import { ChevronLeft } from './Icons'

const DAYS: DayOfWeek[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

interface CreateProgrammeProps {
  onBack: () => void
  onSave: (programme: Omit<Programme, 'id' | 'players'>) => void
}

export default function CreateProgramme({ onBack, onSave }: CreateProgrammeProps) {
  const [name, setName] = useState('')
  const [court, setCourt] = useState('')
  const [ageGroup, setAgeGroup] = useState('')
  const [maxPlayers, setMaxPlayers] = useState('')
  const [fee, setFee] = useState('')
  const [repeatsOn, setRepeatsOn] = useState<DayOfWeek[]>([])
  const [startTime, setStartTime] = useState('5:00 PM')
  const [endTime, setEndTime] = useState('6:00 PM')
  const [saved, setSaved] = useState(false)

  const valid =
    name.trim() !== '' &&
    court.trim() !== '' &&
    ageGroup.trim() !== '' &&
    maxPlayers.trim() !== '' &&
    repeatsOn.length > 0

  const toggleDay = (d: DayOfWeek) => {
    setRepeatsOn((prev) =>
      prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d],
    )
  }

  const handleSave = () => {
    if (!valid) return
    onSave({
      name: name.trim(),
      court: court.trim(),
      ageGroup: ageGroup.trim(),
      maxPlayers: Math.max(1, parseInt(maxPlayers, 10) || 1),
      fee: Math.max(0, parseFloat(fee) || 0),
      repeatsOn,
      startTime,
      endTime,
    })
    setSaved(true)
    setTimeout(onBack, 600)
  }

  return (
    <div className="app">
      <div className="status-bar">9:41</div>
      <div className="header">
        <button className="icon-btn" onClick={onBack} aria-label="Back">
          <ChevronLeft />
        </button>
        <h1 className="header-title">New Programme</h1>
      </div>

      <div className="form">
        <div className="field">
          <label className="field-label">Programme name</label>
          <input
            className="field-input"
            placeholder="e.g. U12 Development"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="field">
          <label className="field-label">Court location</label>
          <input
            className="field-input"
            placeholder="e.g. Sports Hall, Court 1"
            value={court}
            onChange={(e) => setCourt(e.target.value)}
          />
        </div>

        <div className="time-row">
          <div className="field time-field">
            <label className="field-label">Age group</label>
            <input
              className="field-input"
              placeholder="e.g. 8–12"
              value={ageGroup}
              onChange={(e) => setAgeGroup(e.target.value)}
            />
          </div>
          <div className="field time-field">
            <label className="field-label">Max players</label>
            <input
              className="field-input"
              placeholder="e.g. 12"
              inputMode="numeric"
              value={maxPlayers}
              onChange={(e) => setMaxPlayers(e.target.value)}
            />
          </div>
        </div>

        <div className="field">
          <label className="field-label">Fee per session ($)</label>
          <input
            className="field-input"
            placeholder="e.g. 15"
            inputMode="decimal"
            value={fee}
            onChange={(e) => setFee(e.target.value)}
          />
        </div>

        <div className="field">
          <label className="field-label">Repeats on</label>
          <div className="day-pills">
            {DAYS.map((d) => (
              <button
                key={d}
                className={`day-pill${repeatsOn.includes(d) ? ' active' : ''}`}
                onClick={() => toggleDay(d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="time-row">
          <div className="field time-field">
            <label className="field-label">Start time</label>
            <input
              className="field-input"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </div>
          <div className="field time-field">
            <label className="field-label">End time</label>
            <input
              className="field-input"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />
          </div>
        </div>

        <p className="field-hint">
          Recurring sessions are created automatically on the selected days.
        </p>
      </div>

      <div className="bottom-action">
        <button className="primary-btn" onClick={handleSave} disabled={!valid}>
          Save Programme
        </button>
        {saved && <p className="notice">Programme saved!</p>}
      </div>
    </div>
  )
}