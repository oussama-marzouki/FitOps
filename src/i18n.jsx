import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { content } from './content'

const LangContext = createContext({ lang: 'fr', t: content.fr, setLang: () => {} })

function initialLang() {
  try {
    const saved = localStorage.getItem('fitops-lang')
    if (saved === 'fr' || saved === 'en') return saved
  } catch (e) {
    /* storage can be unavailable: ignore */
  }
  return 'fr'
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)

  const setLang = (l) => {
    setLangState(l)
    try {
      localStorage.setItem('fitops-lang', l)
    } catch (e) {
      /* ignore */
    }
  }

  useEffect(() => {
    document.documentElement.lang = content[lang].meta.lang
    document.title = content[lang].meta.title
  }, [lang])

  const value = useMemo(() => ({ lang, t: content[lang], setLang }), [lang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
