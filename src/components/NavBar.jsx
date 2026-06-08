import { Link } from 'react-router-dom'

export default function NavBar() {
  return (
    <nav style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '16px 32px', borderBottom: '1px solid #1a1a1a', background: '#0a0a0a',
      position: 'sticky', top: 0, zIndex: 100
    }}>
      <Link to="/" style={{ textDecoration: 'none', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ color: '#3b82f6', fontSize: '18px' }}>⚡</span>
        <span style={{ fontWeight: '700', fontSize: '15px' }}>Live Sports Intelligence</span>
      </Link>
      <div style={{ display: 'flex', gap: '24px' }}>
        {['Live', 'Schedule', 'Stats'].map(item => (
          <Link key={item} to="/" style={{ color: '#888', textDecoration: 'none', fontSize: '14px' }}>{item}</Link>
        ))}
      </div>
    </nav>
  )
}