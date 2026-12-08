import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const ThemeContext = createContext({ theme: 'light', toggle: () => {} })

// Saved choice first, otherwise follow the visitor's system setting.
function initialTheme() {
  try {
    const saved = localStorage.getItem('fitops-theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch (e) {
    /* storage can be unavailable: ignore */
  }
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch (e) {
    return 'light'
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(initialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const value = useMemo(
    () => ({
      theme,
      toggle: () =>
        setTheme((cur) => {
          const next = cur === 'dark' ? 'light' : 'dark'
          try {
            localStorage.setItem('fitops-theme', next)
          } catch (e) {
            /* ignore */
          }
          return next
        }),
    }),
    [theme]
  )
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)
