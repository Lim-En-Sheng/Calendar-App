import type { DayOfWeek, Programme, Session } from './types'

const DAY_ORDER: DayOfWeek[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function isoDate(y: number, m: number, d: number): string {
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}

export function startOfMonth(year: number, month: number): Date {
  return new Date(year, month, 1)
}

export function monthDays(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate()
}

export function weekdayOf(year: number, month: number, day: number): DayOfWeek {
  return DAY_ORDER[new Date(year, month, day).getDay()]
}

export function isToday(year: number, month: number, day: number): boolean {
  const now = new Date()
  return (
    now.getFullYear() === year &&
    now.getMonth() === month &&
    now.getDate() === day
  )
}

export function todayIso(): string {
  const now = new Date()
  return isoDate(now.getFullYear(), now.getMonth() + 1, now.getDate())
}

export function sessionsForDay(
  programmes: Programme[],
  year: number,
  month: number,
  day: number,
): Session[] {
  const wd = weekdayOf(year, month, day)
  const date = isoDate(year, month + 1, day)
  return programmes
    .filter((p) => p.repeatsOn.includes(wd))
    .sort((a, b) => a.startTime.localeCompare(b.startTime))
    .map((p) => ({
      id: `${p.id}-${date}`,
      programme: p,
      date,
      timeLabel: `${p.startTime} – ${p.endTime}`,
    }))
}

export function spotsLabel(programme: Programme): string {
  const filled = programme.players.length
  const max = programme.maxPlayers
  const capped = Math.min(filled, max)
  return `${capped} / ${max}`
}

export function spotsFull(programme: Programme): boolean {
  return programme.players.length >= programme.maxPlayers
}