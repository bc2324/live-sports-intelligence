const typeColors = {
    'Scoring Run': '#3b82f6',
    'Hot Streak': '#f59e0b',
    'Strong Performance': '#10b981',
    'Momentum Shift': '#8b5cf6',
    'Defensive Pressure': '#ef4444',
    'High Scoring': '#f97316',
  }
  
  export default function InsightFeed({ insights }) {
    if (!insights?.length) return (
      <div style={{ color: '#444', fontSize: '13px', padding: '20px 0' }}>No insights yet — check back during live games.</div>
    )
    return (
      <div>
        {insights.map((insight, i) => (
          <div key={i} style={{
            padding: '14px 16px', marginBottom: '8px',
            background: '#111', borderRadius: '10px', border: '1px solid #1e1e1e'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{
                fontSize: '11px', fontWeight: '600', padding: '2px 8px',
                borderRadius: '4px', background: typeColors[insight.type] + '22',
                color: typeColors[insight.type] || '#888'
              }}>{insight.type}</span>
              {insight.confidence && (
                <span style={{ fontSize: '11px', color: '#555' }}>Confidence {insight.confidence}%</span>
              )}
            </div>
            <div style={{ marginTop: '8px', fontSize: '14px', color: '#ddd' }}>{insight.text}</div>
          </div>
        ))}
      </div>
    )
  }