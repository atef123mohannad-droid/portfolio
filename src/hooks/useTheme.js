import { useEffect, useMemo, useState } from 'react'

const THEME_KEY = 'portfolio-theme'

const getInitialTheme = () => {
  if (typeof window === 'undefined') return 'dark'
  const savedTheme = localStorage.getItem(THEME_KEY)
  if (savedTheme) return savedTheme
  return 'dark'
}

export const useTheme = () => {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  const toggleTheme = useMemo(
    () => () => setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark')),
    []
  )

  return { theme, toggleTheme }
}
