import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from '../i18n/translations'

const LanguageContext = createContext(null)
export const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'si', label: 'සිංහල' },
  { code: 'ta', label: 'தமிழ்' }
]

function resolve(obj, keys) {
  let cur = obj
  for (const k of keys) {
    if (cur && typeof cur === 'object' && k in cur) cur = cur[k]
    else return undefined
  }
  return cur
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = typeof window !== 'undefined' && localStorage.getItem('netcom-lang')
    return ['en', 'si', 'ta'].includes(saved) ? saved : 'en'
  })

  useEffect(() => {
    localStorage.setItem('netcom-lang', lang)
    document.documentElement.lang = lang
    document.body.classList.remove('font-si', 'font-ta')
    if (lang === 'si') document.body.classList.add('font-si')
    if (lang === 'ta') document.body.classList.add('font-ta')
  }, [lang])

  const t = (key) => {
    const keys = key.split('.')
    const val = resolve(translations[lang], keys)
    if (val !== undefined) return val
    const fallback = resolve(translations.en, keys)
    return fallback !== undefined ? fallback : key
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
export const useLang = () => useContext(LanguageContext)