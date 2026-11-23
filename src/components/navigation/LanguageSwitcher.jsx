import { Globe } from 'lucide-react'
import { LANGS, useLang } from '../../context/LanguageContext'

export default function LanguageSwitcher({ light = false }) {
  const { lang, setLang } = useLang()
  return (
    <div className={`relative flex items-center gap-1.5 text-sm font-medium ${light ? 'text-white/80' : 'text-navy/70'}`}>
      <Globe className="h-4 w-4" />
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value)}
        aria-label="Select language"
        className={`cursor-pointer rounded-md border border-transparent bg-transparent py-1 pl-1 pr-2 focus:border-blue ${light ? 'text-white' : 'text-navy'}`}
      >
        {LANGS.map((l) => (
          <option key={l.code} value={l.code} className="text-navy">{l.label}</option>
        ))}
      </select>
    </div>
  )
}