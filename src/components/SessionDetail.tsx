import type { Session } from '../types'
import { spotsFull, spotsLabel } from '../dates'
import { Checked, ChevronLeft } from './Icons'

interface SessionDetailProps {
  session: Session
  onBack: () => void
  onEdit: (programmeId: string) => void
}

export default function SessionDetail({ session, onBack, onEdit }: SessionDetailProps) {
  const p = session.programme
  const full = spotsFull(p)

  return (
    <div className="app">
      <div className="status-bar">9:41</div>
      <div className="header">
        <button className="icon-btn" onClick={onBack} aria-label="Back">
          <ChevronLeft />
        </button>
        <h1 className="header-title">Session</h1>
      </div>

      <div className="scroll">
        <div className="hero-card">
          <span className="hero-chip">{session.timeLabel}</span>
          <h2 className="hero-title">{p.name}</h2>
          <p className="hero-sub">
            Ages {p.ageGroup} • {p.court} • {p.repeatsOn.join(' & ')}
          </p>
          <p className="hero-spots">{spotsLabel(p)} spots filled</p>
        </div>

        <h2 className="section-title">Signed Up Players</h2>
        <div className="player-list">
          {p.players.length === 0 && (
            <div className="empty-state">
              <h3>No sign-ups yet</h3>
              <p>Players will appear here once they join.</p>
            </div>
          )}
          {p.players.map((pl) => (
            <div key={pl.id} className="player-row">
              <div className="avatar">
                {pl.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
              </div>
              <div className="player-info">
                <p className="player-name">{pl.name}</p>
                <p className="player-note">{pl.note}</p>
              </div>
              {pl.paid && <Checked />}
            </div>
          ))}
          {!full && p.players.length > 0 && (
            <div className="empty-state">
              <p>{p.maxPlayers - p.players.length} spot(s) remaining.</p>
            </div>
          )}
        </div>
      </div>

      <div className="bottom-action">
        <button className="primary-btn" onClick={() => onEdit(p.id)}>
          Edit Session
        </button>
      </div>
    </div>
  )
}