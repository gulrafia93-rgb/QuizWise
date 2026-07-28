import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('quizwise_theme')

    if (saved === 'light' || saved === 'dark') {
      return saved
    }

    return 'light'
  })


  useEffect(() => {

    const root = document.documentElement


    if (theme === 'dark') {

      root.classList.add('dark')

      // Fresh Dark Theme
     // Dark Theme
root.style.setProperty('--background', '#2D221B')
root.style.setProperty('--card', '#3A2B22')
root.style.setProperty('--primary', '#D4A373')
root.style.setProperty('--text', '#F7F1E8')
root.style.setProperty('--accent', '#5A4333')


    } else {

      root.classList.remove('dark')

      // Fresh Light Theme
     // Light Theme
root.style.setProperty('--background', '#FCFAF7')
root.style.setProperty('--card', '#F7F1E8')
root.style.setProperty('--primary', '#7A5230')
root.style.setProperty('--text', '#4A3123')
root.style.setProperty('--accent', '#E9DDCC')

    }


    localStorage.setItem('quizwise_theme', theme)


  }, [theme])


  function toggleTheme() {
    setTheme((prev) =>
      prev === 'dark' ? 'light' : 'dark'
    )
  }


  return (
    <ThemeContext.Provider value={{theme, toggleTheme}}>
      {children}
    </ThemeContext.Provider>
  )
}


export function useTheme() {
  return useContext(ThemeContext)
}