import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import InsightFeed from '../components/InsightFeed'
import PlayerStatsPanel from '../components/PlayerStatsPanel'
import { generateInsights, getMomentumData } from '../utils/insights'

const API_KEY = import.meta.env.VITE_BALLDONTLIE_API_KEY

export default function GameDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [game, setGame] = useState(null)
  const [stats, setStats] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 30000)
    return () => clearInterval(interval)
  }, [id])

  async function fetchData() {
    try {
      const [gameRes, statsRes] = await Promise.all([
        axios.get(`https://api.balldontlie.io/v1/games/${id}`, { headers: { Authorization: API_KEY } }),
        axios.get('https://api.balldontlie.io/v1/stats', { headers: { Authorization: API_KEY }, params: { game_ids: [id], per_page: 25 } })
      ])
      setGame(gameRes.data.data)
      setStats(statsRes.data.data.filter(s => s.pts > 0).sort((a, b) => b.pts - a.pts))
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', color: '#555' }}>Loading game...</div>
  if (!game) return <div style={{ textAlign: 'center', marginTop: '80px', color: '#555' }}>Game not found.</div>

  const insights = generateInsights(game, stats)
  const momentumData = getMomentumData(game.home_team_score, game.visitor_team_score)
  const isLive = game.status === 'in progress' || (game.period > 0 && game.status !== 'Final')

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 24px' }}>
      <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', color: '#555', cursor: 'pointer', fontSize: '14px', marginBottom: '24px', padding: 0 }}>
        ← Back
      </button>

      {/* Scoreboard */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '48px' }}>
          <div>
            <div style={{ fontSize: '14px', color: '#aaa', marginBottom: '8px' }}>{game.visitor_team.full_name}</div>
            <div style={{ fontSize: '64px', fontWeight: '800' }}>{game.visitor_team_score}</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '11px', color: isLive ? '#3b82f6' : '#555', fontWeight: '700', marginBottom: '4px' }}>{isLive ? 'LIVE' : 'FINAL'}</div>
            <div style={{ fontSize: '16px', color: '#3b82f6', fontWeight: '600' }}>Q{game.period}</div>
            <div style={{ fontSize: '14px', color: '#3b82f6' }}>{game.time}</div>
          </div>
          <div>
            <div style={{ fontSize: '14px', color: '#aaa', marginBottom: '8px' }}>{game.home_team.full_name}</div>
            <div style={{ fontSize: '64px', fontWeight: '800' }}>{game.home_team_score}</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
        {/* Momentum Chart */}
        <div style={{ background: '#111', border: '1px solid #1e1e1e', borderRadius: '12px', padding: '20px' }}>
          <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '4px' }}>Game Pulse</div>
          <div style={{ fontSize: '11px', color: '#555', marginBottom: '16px' }}>Momentum over time</div>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={momentumData}>
              <XAxis dataKey="quarter" stroke="#333" tick={{ fill: '#555', fontSize: 11 }} />
              <YAxis stroke="#333" tick={{ fill: '#555', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '8px', color: '#fff' }} />
              <Line type="monotone" dataKey="momentum" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <PlayerStatsPanel stats={stats} />
      </div>

      {/* Insight Feed */}
      <div>
        <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '4px' }}>Live Insight Feed</div>
        <div style={{ fontSize: '11px', color: '#555', marginBottom: '16px' }}>AI-generated insights from game data</div>
        <InsightFeed insights={insights} />
      </div>
    </div>
  )
}