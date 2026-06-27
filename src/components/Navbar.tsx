import { Link } from 'react-router-dom'
import { XPBadge } from './XPBadge'
import { StreakBadge } from './StreakBadge'

export function Navbar() {
  return (
    <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-gray-100 px-4 py-3 flex items-center justify-between shadow-sm">
      <Link to="/" className="flex items-center gap-2">
        <span className="text-2xl">⏰</span>
        <div>
          <div className="font-black text-gray-900 leading-none text-sm">TBT</div>
          <div className="text-xs text-gray-400 leading-none">Take Back Your Time</div>
        </div>
      </Link>
      <div className="flex items-center gap-2">
        <XPBadge />
        <StreakBadge />
        <Link to="/progress" className="text-xs font-bold text-gray-500 hover:text-gray-800 px-2">
          Deck 🃏
        </Link>
      </div>
    </nav>
  )
}
