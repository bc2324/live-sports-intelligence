import { useNavigate } from 'react-router-dom'

export default function GameCard({ game, insight }) {
  const navigate = useNavigate()
  const isLive = game.status === 'in progress' || (game.period > 0 && game.time !== '0:00')

  return (
    <div onClick={() => navigate(`/game/${game.id}`)} style={{
      background: '#111', border: '1px solid #1e1e1e', borderRadius: '12px',
      padding: '20px 24px', cursor: 'pointer', transition: 'border-color 0.2s',
      marginBottom: '8px'
    }}
    onMouseEnter={e => e.currentTarget.style.borderColor = '#3b82f6'}
    onMouseLeave={e => e.currentTarget.style.borderColor = '#1e1e1e'}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ minWidth: '120px' }}>
          <div style={{ fontSize: '13px', color: '#aaa', marginBottom: '4px' }}>{game.visitor_team.abbreviation}</div>
          <div style={{ fontSize: '32px', fontWeight: '700' }}>{game.visitor_team_score}</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '11px', color: isLive ? '#3b82f6' : '#666', fontWeight: '600', marginBottom: '4px' }}>
            {isLive ? 'LIVE' : 'FINAL'}
          </div>
          <div style={{ fontSize: '13px', color: '#3b82f6', fontWeight: '600' }}>
            Q{game.period} {game.time}
          </div>
        </div>
        <div style={{ minWidth: '120px', textAlign: 'right' }}>
          <div style={{ fontSize: '13px', color: '#aaa', marginBottom: '4px' }}>{game.home_team.abbreviation}</div>
          <div style={{ fontSize: '32px', fontWeight: '700' }}>{game.home_team_score}</div>
        </div>
      </div>
      {insight && (
        <div style={{ marginTop: '12px', fontSize: '12px', color: '#666', borderTop: '1px solid #1a1a1a', paddingTop: '10px' }}>
          {insight}
        </div>
      )}
    </div>
  )
}