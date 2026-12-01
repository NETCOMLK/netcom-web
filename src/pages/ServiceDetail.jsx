import { useState } from 'react'
import { useParams, Navigate, Link } from 'react-router-dom'
import { MessageCircle, CheckCircle2, ArrowLeft, ShieldCheck, PhoneCall, ArrowRight } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import Button from '../components/common/Button'
import ServiceCard, { SERVICE_ICONS } from '../components/cards/ServiceCard'
import WhatsAppTicketModal from '../components/forms/WhatsAppTicketModal'
import { serviceKeys } from '../data/services'
import { buildWhatsAppLink } from '../config/siteConfig'

// Hardcoded English fallbacks for the detail page
const SERVICE_DETAILS = {
  itConsultancy: { title: ' SMB IT Consultancy', short: 'Business IT consulting and infrastructure planning.', desc: 'We provide expert business IT consulting, infrastructure planning, and technical support to ensure your technology aligns perfectly with your business goals.', benefits: ['Strategic planning', 'Cost optimization', 'Expert guidance'], apps: ['Businesses', 'Startups', 'Corporate IT'] },
  networkSolutions: { title: 'Network Solutions', short: 'Network design, structured cabling and implementation.', desc: 'Complete network design, structured cabling, and implementation to ensure fast, stable, and secure connectivity across your entire organization.', benefits: ['Stable connectivity', 'Scalable design', 'Secure infrastructure'], apps: ['Offices', 'Branches', 'Enterprise'] },
  cctvSolutions: { title: 'CCTV Solutions', short: 'Advanced video surveillance and remote monitoring.', desc: 'Advanced video surveillance systems with remote monitoring capabilities to protect your assets and ensure complete peace of mind.', benefits: ['Complete coverage', 'Remote monitoring', 'High-definition video'], apps: ['Retail', 'Warehouses', 'Corporate offices'] },
  fireSecurity: { title: 'Fire & Security', short: 'Fire detection, burglar alarms and integrated security.', desc: 'Comprehensive fire detection, burglar alarms, and integrated security systems designed to safeguard lives and property.', benefits: ['Early detection', 'Integrated alarms', 'Life safety'], apps: ['Buildings', 'Factories', 'Commercial spaces'] },
  hotelTechnology: { title: 'Hotel Technology', short: 'Hotel Wi-Fi, electronic room locks and smart systems.', desc: 'Modern hotel technology solutions including high-speed Wi-Fi, electronic room locks, and smart hotel management systems.', benefits: ['Guest satisfaction', 'Secure access', 'Reliable Wi-Fi'], apps: ['Hotels', 'Resorts', 'Guest houses'] },
  attendanceAccess: { title: 'Attendance & Access', short: 'Biometric attendance and intelligent access control.', desc: 'Biometric attendance systems and intelligent access control solutions to manage staff and secure restricted areas.', benefits: ['Accurate tracking', 'Secure entry', 'Time savings'], apps: ['Offices', 'Factories', 'Restricted areas'] },
  videoDoorPhones: { title: 'Video Door Phones', short: 'Smart intercom and video entry systems.', desc: 'Smart intercom and video entry systems that allow you to see and communicate with visitors before granting access.', benefits: ['Enhanced security', 'Visual verification', 'Two-way audio'], apps: ['Homes', 'Apartments', 'Offices'] },
  soundSystems: { title: 'Sound Systems', short: 'Professional audio, PA and background music.', desc: 'Professional audio solutions, public address (PA) systems, and background music installations for any environment.', benefits: ['Clear audio', 'Zone control', 'Professional setup'], apps: ['Hotels', 'Retail', 'Public venues'] },
  smartBoards: { title: 'Smart Board & Interactive Displays', short: 'Interactive displays for education and business.', desc: 'Modern interactive displays for education, presentations, and business meetings, enhancing collaboration and learning.', benefits: ['Interactive learning', 'Better presentations', 'Modern collaboration'], apps: ['Schools', 'Boardrooms', 'Training centers'] },
  troubleshooting: { title: 'Network Troubleshooting', short: 'Fast diagnosis and resolution of network issues.', desc: 'Rapid diagnosis and resolution of network faults, performance problems and connectivity issues to minimize downtime.', benefits: ['Fast response', 'Minimal downtime', 'Root-cause analysis'], apps: ['Any business network', 'Emergency support'] }
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const { t } = useLang()
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  if (!serviceKeys.includes(slug)) return <Navigate to="/services" replace />

  const Icon = SERVICE_ICONS[slug]
  const fallbackData = SERVICE_DETAILS[slug] || {}
  
  // Translation logic with fallback to English data
  const rawTitle = t(`services.items.${slug}.title`)
  const title = (rawTitle && !rawTitle.includes('services.items')) ? rawTitle : fallbackData.title
  
  const rawShort = t(`services.items.${slug}.short`)
  const shortDesc = (rawShort && !rawShort.includes('services.items')) ? rawShort : fallbackData.short
  
  const rawDesc = t(`services.items.${slug}.desc`)
  const fullDesc = (rawDesc && !rawDesc.includes('services.items')) ? rawDesc : fallbackData.desc
  
  const rawBenefits = t(`services.items.${slug}.benefits`)
  const benefits = Array.isArray(rawBenefits) ? rawBenefits : (fallbackData.benefits || [])
  
  const rawApps = t(`services.items.${slug}.apps`)
  const apps = Array.isArray(rawApps) ? rawApps : (fallbackData.apps || [])

  const related = serviceKeys.filter((k) => k !== slug).slice(0, 3)

  return (
    <div className="w-full overflow-hidden">
      <style>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade-up { animation: fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fade-in { animation: fadeIn 0.8s ease-out forwards; }
        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
      `}</style>

      {/* HERO SECTION */}
      <div className="bg-navy text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(22,75,255,0.15),transparent_60%)] animate-fade-in"></div>
        
        <div className="container-px relative z-10">
          <div className="animate-fade-up">
            <Link to="/services" className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-white/60 hover:text-white transition-all hover:-translate-x-1">
              <ArrowLeft className="h-4 w-4" /> {t('common.backToServices') || 'Back to Services'}
            </Link>
          </div>
          
          <div className="animate-fade-up delay-100">
            {/* 👇 UPDATED ICON LOGIC HERE 👇 */}
            <span className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-blue text-white shadow-lg shadow-blue/30">
              {slug === 'cctvSolutions' ? (
                <img 
                  src="/images/cctv-icon.png" 
                  alt="CCTV" 
                  className="h-9 w-9 object-contain brightness-0 invert" 
                />
              ) : (
                <Icon className="h-8 w-8" />
              )}
            </span>
            
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
            <p className="mt-6 max-w-2xl text-lg text-white/70">{shortDesc}</p>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT SECTION */}
      <div className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-px">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            
            {/* LEFT SIDE: Detailed Info */}
            <div className="lg:col-span-8 animate-fade-up delay-200">
              <h2 className="text-2xl font-bold text-navy flex items-center gap-2">
                <span className="w-8 h-1 bg-orange rounded-full"></span> Service Overview
              </h2>
              <p className="mt-6 text-base leading-relaxed text-muted">
                {fullDesc}
              </p>

              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                {/* Benefits */}
                <div className="group rounded-xl border border-navy/10 bg-light p-6 transition-all duration-300 hover:shadow-md hover:border-blue/30 hover:-translate-y-1">
                  <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-navy">
                    <ShieldCheck className="h-5 w-5 text-blue transition-transform group-hover:scale-110" /> Key Benefits
                  </h3>
                  <ul className="mt-5 space-y-4">
                    {benefits.map((b, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-navy/80 group-hover:text-navy transition-colors">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue" /> 
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Applications */}
                <div className="group rounded-xl border border-navy/10 bg-light p-6 transition-all duration-300 hover:shadow-md hover:border-orange/30 hover:-translate-y-1">
                  <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-navy">
                    <ShieldCheck className="h-5 w-5 text-orange transition-transform group-hover:scale-110" /> Typical Applications
                  </h3>
                  <ul className="mt-5 space-y-4">
                    {apps.map((a, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-navy/80 group-hover:text-navy transition-colors">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" /> 
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: CTA Sidebar */}
            <div className="lg:col-span-4 animate-fade-up delay-300">
              <div className="rounded-xl border border-navy/10 bg-white p-6 shadow-xl shadow-navy/5 sticky top-28 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue to-orange"></div>
                
                <h3 className="text-xl font-bold text-navy mt-2">Need this service?</h3>
                <p className="mt-2 text-sm text-muted">Contact our engineers today for a free consultation and quote.</p>
                
                <div className="mt-8 space-y-4">
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#25D366]/20 transition-all hover:scale-105"
                  >
                    <MessageCircle className="h-5 w-5" /> Request Ticket
                  </button>

                  <Button to="/contact" variant="primary" className="w-full group">
                    <PhoneCall className="h-4 w-4 transition-transform group-hover:rotate-12" /> Request a Quote
                  </Button>
                </div>

                <div className="mt-8 border-t border-navy/10 pt-6">
                  <p className="text-xs text-center text-muted">Or call us directly at<br/>
                    <a href="tel:+94354919191" className="text-base font-bold text-navy mt-1 inline-block hover:text-blue transition-colors">
                      035 491 9191
                    </a>
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* RELATED SERVICES */}
      <div className="bg-light py-16 border-t border-navy/5">
        <div className="container-px">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-navy">Explore Related Services</h2>
            <Link to="/services" className="hidden sm:flex items-center gap-1 text-sm font-bold text-blue hover:underline group">
              View All <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((k) => <ServiceCard key={k} serviceKey={k} />)}
          </div>
        </div>
      </div>

      {/* THE WHATSAPP MODAL */}
      <WhatsAppTicketModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        defaultService={title} 
      />
    </div>
  )
}