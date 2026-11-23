import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { useLang } from '../../context/LanguageContext'
import { siteConfig } from '../../config/siteConfig'
import logo from '../../assets/logo.png'


const FacebookIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)
const InstagramIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)
const LinkedinIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const navLinks = [
  { key: 'home', to: '/' }, { key: 'about', to: '/about' },
  { key: 'services', to: '/services' }, { key: 'projects', to: '/projects' },
  { key: 'partners', to: '/partners' }, { key: 'customers', to: '/customers' },
  { key: 'contact', to: '/contact' }
]

const svcLinks = [
  { key: 'itConsultancy', text: 'IT Consultancy' },
  { key: 'networkSolutions', text: 'Network Solutions' },
  { key: 'cctvSolutions', text: 'CCTV Solutions' },
  { key: 'fireSecurity', text: 'Fire & Security' },
  { key: 'hotelTechnology', text: 'Hotel Technology' },
  { key: 'attendanceAccess', text: 'Attendance & Access' },
  { key: 'videoDoorPhones', text: 'Video Door Phones' },
  { key: 'soundSystems', text: 'Sound Systems' },
  { key: 'smartBoards', text: 'Smart Boards' },
  { key: 'troubleshooting', text: 'Network Troubleshooting' }
]

export default function Footer() {
  const { t } = useLang()
  const { social } = siteConfig.company

  return (
    <footer className="bg-navy text-white/80">
      <div className="container-px grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        
        
        <div>
          <div className="flex items-center gap-2.5">
            <img 
              src={logo} 
              alt="NETCOM IT SOLUTIONS" 
              className="h-10 w-10 rounded-lg bg-white object-contain p-1 sm:h-12 sm:w-12" 
            />
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-extrabold tracking-tight sm:text-base">
                <span className="text-blue">NET</span>
                <span className="text-orange">COM</span>
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-white/50">IT Solutions</span>
            </div>
          </div>
          
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            {t('footer.tagline') || 'Empowering Businesses with Smarter Technology Solutions'}
          </p>
          
          <div className="mt-6 flex items-center gap-4">
            <a href={social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-white/50 transition-colors hover:text-blue">
              <FacebookIcon className="h-5 w-5" />
            </a>
            <a href={social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-white/50 transition-colors hover:text-orange">
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a href={social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white/50 transition-colors hover:text-blue">
              <LinkedinIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">{t('footer.quickLinks') || 'Quick Links'}</h4>
          <ul className="space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.key}>
                <Link to={l.to} className="text-white/60 transition-colors hover:text-white">
                  {t(`nav.${l.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

      
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">{t('footer.services') || 'Services'}</h4>
          <ul className="space-y-2 text-sm">
            {svcLinks.map((s) => {
              
              const translated = t(`services.items.${s.key}.title`)
              const title = translated.includes('services.items') ? s.text : translated
              
              return (
                <li key={s.key}>
                  <Link to={`/services/${s.key}`} className="text-white/60 transition-colors hover:text-white">
                    {title}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>

       
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">{t('footer.contact') || 'Contact'}</h4>
          <ul className="space-y-3 text-sm text-white/60">
            <li className="flex gap-2">
              <Phone className="h-4 w-4 shrink-0 text-blue" />
              <span>{siteConfig.company.phone}</span>
            </li>
            <li className="flex gap-2">
              <Mail className="h-4 w-4 shrink-0 text-blue" />
              <span>{siteConfig.company.email}</span>
            </li>
            <li className="flex gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-blue" />
              <span>{siteConfig.company.address}</span>
            </li>
            <li className="flex gap-2">
              <Clock className="h-4 w-4 shrink-0 text-blue" />
              <span>{siteConfig.company.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-px flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/50 sm:flex-row">
          
          <p>© {new Date().getFullYear()} {siteConfig.company.name}. {t('footer.rights') || 'All rights reserved.'}</p>
          <div className="flex items-center gap-4 mt-1">
              <Link to="/legal" className="hover:text-white transition-colors">Privacy Policy</Link>
              <span className="text-white/20">|</span>
              <Link to="/legal" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          
          
          <p className="flex items-center gap-1.5 font-medium">
            Designed & Developed by 
            <span className="font-extrabold tracking-wide">
              <span className="text-blue">NET</span>
              <span className="text-orange">COM</span>
            </span>
          </p>
          
          <p className="hidden sm:block">{t('footer.tagline') || 'Empowering Businesses with Smarter Technology Solutions'}</p>
        </div>
      </div>
    </footer>
  )
}