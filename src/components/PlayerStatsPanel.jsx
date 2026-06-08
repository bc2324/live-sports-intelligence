export default function PlayerStatsPanel({ stats }) {
    if (!stats?.length) return null
    return (
      <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: '12px', padding: '20px' }}>
        <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '4px' }}>Key Stats</div>
        <div style={{ fontSize: '11px', color: '#555', marginBottom: '16px' }}>Top performers</div>
        {stats.slice(0, 5).map((p, i) => (
          <div key={i} style={{ marginBottom: '16px' }}>
            <div style={{ fontSize: '13px', color: '#aaa', marginBottom: '6px' }}>
              {p.player.first_name} {p.player.last_name}
            </div>
            <div style={{ display: 'flex', gap: '16px' }}>
              {[['PTS', p.pts], ['REB', p.reb], ['AST', p.ast]].map(([label, val]) => (
                <div key={label}>
                  <div style={{ fontSize: '20px', fontWeight: '700' }}>{val ?? '-'}</div>
                  <div style={{ fontSize: '10px', color: '#555' }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    )
  }