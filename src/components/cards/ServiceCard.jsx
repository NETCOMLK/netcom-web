import { Link } from 'react-router-dom'
import { Shield, Network, Activity, Briefcase, Flame, Hotel, Fingerprint, PhoneCall, Music, Monitor, ArrowRight } from 'lucide-react'
import { useLang } from '../../context/LanguageContext'

// Custom CCTV Camera SVG Icon
const CctvIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2 8h12v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8Z" />
    <path d="M14 10h4a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-4" />
    <path d="M18 14v4" />
    <path d="M6 18v2" />
    <circle cx="8" cy="12" r="2" />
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
  itConsultancy: { title: 'SMB IT Consultancy', short: 'Business IT consulting and infrastructure planning.' },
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
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue/20"
    >
      
      {/* 👇 NEW: Eye-Catching Top Banner Background 👇 */}
      <div className="relative h-32 w-full overflow-hidden bg-navy">
        {/* Animated Gradient Mesh */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(22,75,255,0.6),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(255,75,37,0.4),transparent_50%)] transition-transform duration-700 group-hover:scale-110"></div>
        
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:14px_14px]"></div>
        
        {/* Category Badge floating on banner */}
        <span className="absolute top-4 right-4 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-navy">
          Service
        </span>
      </div>

      {/* Icon Container (Floating Over the Banner) */}
      <div className="relative -mt-10 px-6">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-lg shadow-navy/10 border border-navy/5 text-blue transition-all duration-500 group-hover:bg-blue group-hover:text-white group-hover:scale-110 group-hover:rotate-3">
          {serviceKey === 'cctvSolutions' ? (
            <img 
              src="/images/cctv-icon.png" 
              alt="CCTV" 
              style={{ filter: 'invert(29%) sepia(94%) saturate(2252%) hue-rotate(216deg) brightness(99%) contrast(102%)' }}
              className="h-8 w-8 object-contain transition-all duration-300 group-hover:brightness-0 group-hover:invert" 
            />
          ) : (
            <Icon className="h-7 w-7" />
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex flex-1 flex-col px-6 pb-6 pt-4 relative z-10">
        <h3 className="text-xl font-bold text-navy transition-colors duration-300 group-hover:text-blue line-clamp-2">
          {finalTitle}
        </h3>
        
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted line-clamp-3">
          {finalShort}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-navy/5 pt-4">
          <span className="text-sm font-bold text-navy transition-colors group-hover:text-blue">
            {t('common.viewDetails') || 'View Details'}
          </span>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-light transition-colors group-hover:bg-blue group-hover:text-white">
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </div>
        </div>
      </div>

    </Link>
  )
}