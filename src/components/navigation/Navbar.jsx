import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Headset } from 'lucide-react'
import { useLang } from '../../context/LanguageContext'
import LanguageSwitcher from './LanguageSwitcher'
import Button from '../common/Button'
import WhatsAppTicketModal from '../forms/WhatsAppTicketModal'
import { siteConfig } from '../../config/siteConfig'
import logoFull from '../../assets/logo-full.png' 

// 👇 Added 'blog' to the links array 👇
const links = ['home', 'about', 'services', 'projects', 'partners', 'customers', 'blog', 'contact']

const paths = {
  home: '/', 
  about: '/about', 
  services: '/services',
  projects: '/projects', 
  partners: '/partners',
  customers: '/customers', 
  blog: '/blog', // 👈 Added the route path
  contact: '/contact'
}

export default function Navbar() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => { setOpen(false) }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className={`sticky top-0 z-30 w-full border-b transition-colors ${scrolled ? 'border-navy/10 bg-white/95 backdrop-blur' : 'border-transparent bg-white'}`}>
        <div className="container-px flex h-16 items-center justify-between gap-4 lg:h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0" aria-label={siteConfig.company.name}>
            <img 
              src={logoFull} 
              alt="NETCOM IT SOLUTIONS" 
              className="h-10 sm:h-12 w-auto object-contain mix-blend-multiply" 
            />
          </Link>

          {/* Desktop Navigation */}
          {/* 👇 Reduced gap from gap-2 to gap-1 to fit the new link 👇 */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {links.map((k) => (
              <NavLink
                key={k}
                to={paths[k]}
                end={k === 'home'}
                className={({ isActive }) =>
                  `group relative px-3 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-blue' : 'text-navy/80 hover:text-blue'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {t(`nav.${k}`)}
                    {/* Animated Underline */}
                    <span 
                      className={`absolute bottom-0 left-3 right-3 h-0.5 bg-blue transition-transform duration-300 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`} 
                    />
                  </>
                )}
              </NavLink>
            ))}
            
            {/* Support Link */}
            <button
              onClick={() => setIsSupportModalOpen(true)}
              className="ml-1 flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-bold text-orange transition-colors hover:bg-orange/5 hover:text-orange-dark"
            >
              <Headset className="h-4 w-4" />
              Support
            </button>
          </nav>

          {/* Desktop Right Side (Lang + CTA) */}
          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSwitcher />
            <Button to="/contact" variant="primary">{t('common.getInTouch')}</Button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="rounded-md p-2 text-navy lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {open && (
          <div id="mobile-menu" className="border-t border-navy/10 bg-white lg:hidden">
            <div className="container-px flex flex-col gap-1 py-3">
              {links.map((k) => (
                <NavLink
                  key={k}
                  to={paths[k]}
                  end={k === 'home'}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded-md px-3 py-3 text-base font-medium transition-colors ${isActive ? 'bg-light text-blue' : 'text-navy/80 hover:bg-light'}`
                  }
                >
                  {t(`nav.${k}`)}
                </NavLink>
              ))}

              <button
                onClick={() => {
                  setOpen(false)
                  setIsSupportModalOpen(true)
                }}
                className="flex min-h-[44px] items-center gap-2 rounded-md px-3 py-3 text-base font-bold text-orange hover:bg-orange/5"
              >
                <Headset className="h-5 w-5" />
                Request Support
              </button>
              
              <div className="mt-3 flex items-center justify-between gap-3 border-t border-navy/10 pt-3">
                <LanguageSwitcher />
                <Button to="/contact" variant="primary" className="w-full sm:w-auto">{t('common.getInTouch')}</Button>
              </div>
            </div>
          </div>
        )}
      </header>

      <WhatsAppTicketModal 
        isOpen={isSupportModalOpen} 
        onClose={() => setIsSupportModalOpen(false)} 
      />
    </>
  )
}