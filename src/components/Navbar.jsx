import { NavLink } from 'react-router-dom'
import './Navbar.css'

const links = [
  { to: '/', label: '首页' },
  { to: '/about', label: '关于' },
  { to: '/dashboard', label: '后台' }
]

export function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__brand">
        <span>Supabase Blog</span>
        <small>Build • Publish • Share</small>
      </div>
      <nav className="navbar__links">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => (isActive ? 'active' : undefined)}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
      <NavLink to="/dashboard" className="navbar__cta">
        写一篇新文章
      </NavLink>
    </header>
  )
}

