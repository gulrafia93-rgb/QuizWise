import { NavLink } from 'react-router-dom'
import { supabase } from '../supabase'

export default function Header() {
  const navClass = ({ isActive }) =>
    `text-sm font-medium px-3 py-2 rounded-md transition-colors ${
      isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
    }`

  return (
    <header className="flex items-center justify-between px-4 sm:px-6 py-4 border-b bg-white sticky top-0 z-10">
      <NavLink to="/" className="font-bold text-lg text-gray-900 tracking-tight">
        QuizWise
      </NavLink>
      <nav className="flex items-center gap-1 sm:gap-2">
        <NavLink to="/" end className={navClass}>
          Study
        </NavLink>
        <NavLink to="/dashboard" className={navClass}>
          Dashboard
        </NavLink>
        <button
          onClick={() => supabase.auth.signOut()}
          className="text-sm font-medium text-gray-500 hover:text-red-600 px-3 py-2 rounded-md hover:bg-red-50 transition-colors"
          aria-label="Log out"
        >
          Logout
        </button>
      </nav>
    </header>
  )
}