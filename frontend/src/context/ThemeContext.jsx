import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppData } from './AppDataContext.jsx'

const ThemeContext = createContext(null)
const THEME_KEY = 'entradaTheme'

export function ThemeProvider({ children }) {
  const { showToast, activeUser } = useAppData()
  const navigate = useNavigate()
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'
    } catch {
      return 'light'
    }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {}
  }, [theme])

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    showToast(`Theme preference set to ${next}.`, 'info')
  }, [theme, showToast])

  useEffect(() => {
    function handleKeyDown(event) {
      const target = event.target
      const isTyping =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      const modified = event.ctrlKey || event.metaKey || event.altKey

      if (isTyping || modified) return

      if (event.key.toLowerCase() === 't') {
        event.preventDefault()
        toggleTheme()
      } else if (event.key === '/') {
        event.preventDefault()
        document.querySelector('input[type="text"]')?.focus()
      } else if (event.key.toLowerCase() === 'i' || event.key === '!') {
        event.preventDefault()
        document
          .getElementById('itinerary-planner')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else if (event.key.toLowerCase() === 'e') {
        event.preventDefault()
        navigate('/events')
      } else if (event.key.toLowerCase() === 'h') {
        event.preventDefault()
        navigate('/')
      } else if (event.key.toLowerCase() === 'd') {
        event.preventDefault()
        if (activeUser) navigate('/dashboard')
        else showToast('Please sign in to open the dashboard.', 'info')
      } else if (event.key === '?') {
        event.preventDefault()
        showToast(
          'Shortcuts: / search, T theme, I itinerary, E events, H home, D dashboard, ? help.',
          'info',
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [toggleTheme, showToast, navigate, activeUser])

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const value = useContext(ThemeContext)
  if (!value) throw new Error('useTheme must be used inside ThemeProvider')
  return value
}
