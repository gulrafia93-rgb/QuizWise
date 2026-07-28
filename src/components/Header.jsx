import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { supabase } from '../supabase'
import { useTheme } from '../context/ThemeContext'

export default function Header() {
  const [loggingOut, setLoggingOut] = useState(false)
  const { theme, toggleTheme } = useTheme()

  const navClass = ({ isActive }) =>
    `text-sm font-medium px-3 py-2 rounded-lg transition-all duration-200 ${
      isActive
        ? 'bg-[#E9DDCC] dark:bg-[#5A4333] text-[#7A5230] dark:text-[#F7F1E8]'
        : 'text-[#7A5230] dark:text-[#D8C8B5] hover:bg-[#F7F1E8] dark:hover:bg-[#4A372B] hover:text-[#5C3B23] dark:hover:text-white'
    }`

  async function handleLogout() {
    if (loggingOut) return

    setLoggingOut(true)

    try {
      await supabase.auth.signOut()
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <header
      className="
      sticky top-0 z-20
      flex items-center justify-between
      px-4 sm:px-6 py-4
      bg-[#FCFAF7]
      dark:bg-[#2D221B]
      border-b
      border-[#E9DDCC]
      dark:border-[#5A4333]
      shadow-sm
    "
    >
      <NavLink
        to="/"
        className="
        text-xl
        font-bold
        tracking-wide
        text-[#7A5230]
        dark:text-[#F7F1E8]
      "
      >
        QuizWise
      </NavLink>

      <nav className="flex items-center gap-2">

        <NavLink to="/" end className={navClass}>
          Study
        </NavLink>

        <NavLink to="/dashboard" className={navClass}>
          Dashboard
        </NavLink>

        <button
          onClick={toggleTheme}
          aria-label={
            theme === 'dark'
              ? 'Switch to light mode'
              : 'Switch to dark mode'
          }
          className="
          h-10 w-10
          rounded-lg
          bg-[#7A5230]
          hover:bg-[#5C3B23]
          dark:bg-[#D4A373]
          dark:hover:bg-[#C08B57]
          text-white
          dark:text-[#2D221B]
          transition-all
        "
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="
          px-4
          py-2
          rounded-lg
          font-medium
          text-[#7A5230]
          dark:text-[#F7F1E8]
          hover:bg-red-50
          dark:hover:bg-red-950
          hover:text-red-600
          dark:hover:text-red-300
          transition-all
          disabled:opacity-50
          disabled:cursor-not-allowed
        "
        >
          {loggingOut ? 'Logging out...' : 'Logout'}
        </button>

      </nav>
    </header>
  )
}