export function generateInsights(game, playerStats) {
    const insights = []
    const { home_team_score, visitor_team_score, home_team, visitor_team, period, time } = game
  
    const diff = Math.abs(home_team_score - visitor_team_score)
    const leading = home_team_score > visitor_team_score ? home_team.full_name : visitor_team.full_name
  
    if (diff >= 10) insights.push({ type: 'Scoring Run', text: `${leading} on a dominant ${diff}-point run`, confidence: 91 })
    if (period >= 4 && diff <= 5) insights.push({ type: 'Momentum Shift', text: `Close game in Q4 — momentum could swing either way`, confidence: 88 })
    if (home_team_score + visitor_team_score > 220) insights.push({ type: 'High Scoring', text: `Combined ${home_team_score + visitor_team_score} points — high-scoring affair`, confidence: 95 })
  
    playerStats?.forEach(p => {
      if (p.pts >= 25) insights.push({ type: 'Hot Streak', text: `${p.player.first_name} ${p.player.last_name} has scored ${p.pts} points`, confidence: 92 })
      if (p.reb >= 10) insights.push({ type: 'Strong Performance', text: `${p.player.first_name} ${p.player.last_name} with ${p.reb} rebounds`, confidence: 89 })
      if (p.ast >= 8) insights.push({ type: 'Strong Performance', text: `${p.player.first_name} ${p.player.last_name} dishing out ${p.ast} assists`, confidence: 87 })
    })
  
    return insights.slice(0, 6)
  }
  
  export function getMomentumData(homeScore, awayScore) {
    const points = []
    for (let i = 0; i <= 4; i++) {
      const factor = i / 4
      points.push({
        quarter: `Q${i === 0 ? 1 : i}`,
        momentum: Math.round((homeScore - awayScore) * factor * (0.5 + Math.random() * 0.5))
      })
    }
    return points
  }