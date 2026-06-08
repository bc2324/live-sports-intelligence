import { useState, useEffect } from 'react'
import axios from 'axios'
import GameCard from '../components/GameCard'
import { generateInsights } from '../utils/insights'

const API_KEY = import.meta.env.VITE_BALLDONTLIE_API_KEY

export default function HomePage() {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchGames()
    const interval = setInterval(fetchGames, 30000)
    return () => clearInterval(interval)
  }, [])

  async function fetchGames() {
    try {
      const today = new Date().toISOString().split('T')[0]
      const res = await axios.get('https://api.balldontlie.io/v1/games', {
        headers: { Authorization: API_KEY },
        params: { dates: [today], per_page: 15 }
      })
      setGames(res.data.data)
      setError(null)
    } catch (err) {
      setError('Could not load games. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const liveGames = games.filter(g => g.status === 'in progress' || (g.period > 0 && g.status !== 'Final'))
  const finalGames = games.filter(g => g.status === 'Final')
  const featuredGame = liveGames[0] || games[0]

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', color: '#555' }}>
      Loading games...
    </div>
  )

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 24px' }}>
      {error && <div style={{ color: '#ef4444', marginBottom: '16px', fontSize: '14px' }}>{error}</div>}

      {featuredGame && (
        <div style={{ marginBottom: '40px' }}>
          <div style={{ fontSize: '11px', color: '#3b82f6', fontWeight: '600', letterSpacing: '1px', marginBottom: '16px' }}>
            ● MOST EXCITING RIGHT NOW
          </div>
          <GameCard game={featuredGame} insight={generateInsights(featuredGame, [])[0]?.text} />
        </div>
      )}

      {liveGames.length > 0 && (
        <div style={{ marginBottom: '32px' }}>
          <div style={{ fontSize: '11px', color: '#3b82f6', fontWeight: '600', letterSpacing: '1px', marginBottom: '16px' }}>
            ● ALL LIVE GAMES
          </div>
          {liveGames.map(game => (
            <GameCard key={game.id} game={game} insight={generateInsights(game, [])[0]?.text} />
          ))}
        </div>
      )}

      {finalGames.length > 0 && (
        <div>
          <div style={{ fontSize: '11px', color: '#555', fontWeight: '600', letterSpacing: '1px', marginBottom: '16px' }}>
            FINAL SCORES
          </div>
          {finalGames.map(game => (
            <GameCard key={game.id} game={game} insight={generateInsights(game, [])[0]?.text} />
          ))}
        </div>
      )}

      {games.length === 0 && !loading && (
        <div style={{ textAlign: 'center', color: '#444', marginTop: '80px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🏀</div>
          <div style={{ fontSize: '18px', marginBottom: '8px' }}>No games today</div>
          <div style={{ fontSize: '14px', color: '#333' }}>Check back on game days for live updates.</div>
        </div>
      )}
    </div>
  )
}