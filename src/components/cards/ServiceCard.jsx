import { Link } from 'react-router-dom'
import { Shield, Network, Activity, Briefcase, Flame, Hotel, Fingerprint, PhoneCall, Music, Monitor, ArrowRight } from 'lucide-react'
import { useLang } from '../../context/LanguageContext'

// Fallback icon if image fails to load
const CctvIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 3h4" /><path d="M20 3v4" /><path d="M6 7h12a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z" /><path d="M4 11a8 8 0 0 0 16 0" /><circle cx="12" cy="14" r="2" />
  </svg>
)

export const SERVICE_ICONS = {
  itConsultancy: Briefcase, 
  networkSolutions: Network, 
  cctvSolutions: CctvIcon, 
  fireSecurity: Flame, 
  hotelTechnology: Hotel, 
  attendanceAccess: Fingerprint, 
  videoDoorPhones: PhoneCall, 
  soundSystems: Music, 
  smartBoards: Monitor, 
  troubleshooting: Activity
}

const SERVICE_DATA = {
  itConsultancy: { title: 'IT Consultancy', short: 'Business IT consulting and infrastructure planning.' },
  networkSolutions: { title: 'Network Solutions', short: 'Network design, structured cabling and implementation.' },
  cctvSolutions: { title: 'CCTV Solutions', short: 'Advanced video surveillance and remote monitoring.' },
  fireSecurity: { title: 'Fire & Security', short: 'Fire detection, burglar alarms and integrated security.' },
  hotelTechnology: { title: 'Hotel Technology', short: 'Hotel Wi-Fi, electronic room locks and smart systems.' },
  attendanceAccess: { title: 'Attendance & Access', short: 'Biometric attendance and intelligent access control.' },
  videoDoorPhones: { title: 'Video Door Phones', short: 'Smart intercom and video entry systems.' },
  soundSystems: { title: 'Sound Systems', short: 'Professional audio, PA and background music.' },
  smartBoards: { title: 'Smart Board & Interactive Displays', short: 'Interactive displays for education and business.' },
  troubleshooting: { title: 'Network Troubleshooting', short: 'Fast diagnosis and resolution of network issues.' }
}

export default function ServiceCard({ serviceKey }) {
  const { t } = useLang()
  const Icon = SERVICE_ICONS[serviceKey] || Shield
  
  let translatedTitle = t(`services.items.${serviceKey}.title`)
  let translatedShort = t(`services.items.${serviceKey}.short`)

  const finalTitle = (translatedTitle && !translatedTitle.includes('services.items')) 
    ? translatedTitle 
    : (SERVICE_DATA[serviceKey]?.title || 'Service')

  const finalShort = (translatedShort && !translatedShort.includes('services.items')) 
    ? translatedShort 
    : (SERVICE_DATA[serviceKey]?.short || 'Professional IT Solutions')

  return (
    <Link 
      to={`/services/${serviceKey}`} 
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue/30 hover:shadow-xl"
    >
      <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-blue to-orange opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>

      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue/5 text-blue transition-all duration-300 group-hover:bg-blue group-hover:text-white group-hover:scale-110">
        
        {serviceKey === 'cctvSolutions' ? (
          <img 
            src="/images/cctv-icon.png" 
            alt="CCTV" 
            // 👇 This filter turns the black image into your brand's blue color
            style={{ filter: 'invert(29%) sepia(94%) saturate(2252%) hue-rotate(216deg) brightness(99%) contrast(102%)' }}
            // On hover, it turns pure white
            className="h-8 w-8 object-contain transition-all duration-300 group-hover:brightness-0 group-hover:invert" 
          />
        ) : (
          <Icon className="h-7 w-7" />
        )}
        
      </div>

      <h3 className="text-xl font-bold text-navy group-hover:text-blue transition-colors duration-300 line-clamp-2">
        {finalTitle}
      </h3>
      
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted line-clamp-3">
        {finalShort}
      </p>

      <div className="mt-6 flex items-center gap-2 text-sm font-bold text-navy transition-colors group-hover:text-blue">
        <span>{t('common.viewDetails') || 'View Details'}</span>
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-light transition-colors group-hover:bg-blue/10">
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  )
}