export type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun'

export interface Player {
  id: string
  name: string
  note: string
  paid: boolean
}

export interface Programme {
  id: string
  name: string
  court: string
  ageGroup: string
  maxPlayers: number
  fee: number
  repeatsOn: DayOfWeek[]
  startTime: string
  endTime: string
  players: Player[]
}

export interface Session {
  id: string
  programme: Programme
  date: string // ISO yyyy-mm-dd
  timeLabel: string
}