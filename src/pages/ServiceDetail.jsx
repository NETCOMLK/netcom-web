import { useState } from 'react'
import { useParams, Navigate, Link } from 'react-router-dom'
import { MessageCircle, CheckCircle2, ArrowLeft, ShieldCheck, PhoneCall, ArrowRight, Settings, Wrench, Shield, PhoneCall as PhoneIcon } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import Button from '../components/common/Button'
import ServiceCard, { SERVICE_ICONS } from '../components/cards/ServiceCard'
import WhatsAppTicketModal from '../components/forms/WhatsAppTicketModal'
import useSEO from '../hooks/useSEO'
import ScrollReveal from '../components/common/ScrollReveal'
import { serviceKeys } from '../data/services'
import { buildWhatsAppLink, siteConfig } from '../config/siteConfig'

// Expanded fallback data for richer content
const SERVICE_DETAILS = {
  itConsultancy: { title: 'SMB IT Consultancy', short: 'Business IT consulting and infrastructure planning.', desc: 'We provide expert business IT consulting, infrastructure planning, and technical support to ensure your technology aligns perfectly with your business goals. Our team assesses your current setup and designs a roadmap for future growth.', benefits: ['Strategic planning', 'Cost optimization', 'Expert guidance', 'Vendor management'], apps: ['Businesses', 'Startups', 'Corporate IT'] },
  networkSolutions: { title: 'Network Solutions', short: 'Network design, structured cabling and implementation.', desc: 'Complete network design, structured cabling, and implementation to ensure fast, stable, and secure connectivity across your entire organization. We handle everything from server room setup to desk-level connectivity.', benefits: ['Stable connectivity', 'Scalable design', 'Secure infrastructure', 'Minimal downtime'], apps: ['Offices', 'Branches', 'Enterprise'] },
  cctvSolutions: { title: 'CCTV Solutions', short: 'Advanced video surveillance and remote monitoring.', desc: 'Advanced video surveillance systems with remote monitoring capabilities to protect your assets and ensure complete peace of mind. We use high-definition IP cameras and NVRs to give you crystal clear footage day and night.', benefits: ['Complete coverage', 'Remote monitoring', 'High-definition video', 'Night vision'], apps: ['Retail', 'Warehouses', 'Corporate offices'] },
  fireSecurity: { title: 'Fire & Security', short: 'Fire detection, burglar alarms and integrated security.', desc: 'Comprehensive fire detection, burglar alarms, and integrated security systems designed to safeguard lives and property. We install and maintain systems that comply with local safety regulations.', benefits: ['Early detection', 'Integrated alarms', 'Life safety', 'Regulatory compliance'], apps: ['Buildings', 'Factories', 'Commercial spaces'] },
  hotelTechnology: { title: 'Hotel Technology', short: 'Hotel Wi-Fi, electronic room locks and smart systems.', desc: 'Modern hotel technology solutions including high-speed Wi-Fi, electronic room locks, and smart hotel management systems. Enhance guest satisfaction with seamless connectivity.', benefits: ['Guest satisfaction', 'Secure access', 'Reliable Wi-Fi', 'Smart integration'], apps: ['Hotels', 'Resorts', 'Guest houses'] },
  attendanceAccess: { title: 'Attendance & Access', short: 'Biometric attendance and intelligent access control.', desc: 'Biometric attendance systems and intelligent access control solutions to manage staff and secure restricted areas. Track employee time accurately and prevent unauthorized entry.', benefits: ['Accurate tracking', 'Secure entry', 'Time savings', 'Payroll integration'], apps: ['Offices', 'Factories', 'Restricted areas'] },
  videoDoorPhones: { title: 'Video Door Phones', short: 'Smart intercom and video entry systems.', desc: 'Smart intercom and video entry systems that allow you to see and communicate with visitors before granting access. Perfect for modern homes and secure office lobbies.', benefits: ['Enhanced security', 'Visual verification', 'Two-way audio', 'Remote unlock'], apps: ['Homes', 'Apartments', 'Offices'] },
  soundSystems: { title: 'Sound Systems', short: 'Professional audio, PA and background music.', desc: 'Professional audio solutions, public address (PA) systems, and background music installations for any environment. Crystal clear sound for announcements and ambiance.', benefits: ['Clear audio', 'Zone control', 'Professional setup', 'Emergency paging'], apps: ['Hotels', 'Retail', 'Public venues'] },
  smartBoards: { title: 'Smart Board & Interactive Displays', short: 'Interactive displays for education and business.', desc: 'Modern interactive displays for education, presentations, and business meetings, enhancing collaboration and learning. Engage your audience with interactive touch technology.', benefits: ['Interactive learning', 'Better presentations', 'Modern collaboration', 'Wireless casting'], apps: ['Schools', 'Boardrooms', 'Training centers'] },
  troubleshooting: { title: 'Network Troubleshooting', short: 'Fast diagnosis and resolution of network issues.', desc: 'Rapid diagnosis and resolution of network faults, performance problems and connectivity issues to minimize downtime. Our experts use advanced tools to find the root cause fast.', benefits: ['Fast response', 'Minimal downtime', 'Root-cause analysis', 'Preventative advice'], apps: ['Any business network', 'Emergency support'] }
}

const SEO_DATA = {
  itConsultancy: { title: 'SMB IT Consultancy Services | NETCOM IT Solutions', description: 'Expert IT consulting for small and medium businesses in Sri Lanka. We help you plan, budget, and implement reliable technology.' },
  networkSolutions: { title: 'Business Network Solutions & Cabling | NETCOM Sri Lanka', description: 'Professional network design, structured cabling, and Wi-Fi deployment for offices in Sri Lanka. Get a fast, secure network today.' },
  cctvSolutions: { title: 'CCTV Installation & Surveillance Systems Sri Lanka | NETCOM', description: 'High-definition CCTV installation for homes and businesses. Authorized dealers for Hikvision, Dahua, and ZKTeco. Get a free site assessment.' },
  fireSecurity: { title: 'Fire & Security Systems Sri Lanka | NETCOM', description: 'Professional fire detection and burglar alarm installation for commercial buildings, factories, and offices in Sri Lanka.' },
  hotelTechnology: { title: 'Hotel Technology & Wi-Fi Solutions | NETCOM', description: 'Complete hotel technology solutions including high-speed guest Wi-Fi, electronic room locks, and smart hotel management systems.' },
  attendanceAccess: { title: 'Biometric Access Control & Attendance | NETCOM', description: 'Secure your office with biometric access control and time-attendance systems. Authorized ZKTeco dealer in Sri Lanka.' },
  videoDoorPhones: { title: 'Video Door Phone Installation | NETCOM', description: 'Smart video intercom and door phone systems for homes, apartments, and offices. See and speak to visitors securely.' },
  soundSystems: { title: 'Professional Sound & PA Systems | NETCOM', description: 'Professional audio, public address (PA), and background music installations for hotels, retail spaces, and commercial buildings.' },
  smartBoards: { title: 'Smart Boards & Interactive Displays | NETCOM', description: 'Modern interactive displays for education, boardrooms, and training centers. Enhance collaboration and learning.' },
  troubleshooting: { title: 'Network Troubleshooting Services | NETCOM', description: 'Fast diagnosis and resolution of network faults, slow internet, and connectivity issues for businesses in Sri Lanka.' }
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const { t } = useLang()
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  if (!serviceKeys.includes(slug)) return <Navigate to="/services" replace />

  const Icon = SERVICE_ICONS[slug]
  const fallbackData = SERVICE_DETAILS[slug] || {}
  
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

  const seoInfo = SEO_DATA[slug] || { title: `${title} Sri Lanka | NETCOM IT Solutions`, description: shortDesc }

  useSEO({
    title: seoInfo.title,
    description: seoInfo.description,
    path: `/services/${slug}`,
    schema: {
      "@context": "https://schema.org",
      "@type": "Service",
      "serviceType": title,
      "provider": {
        "@type": "LocalBusiness",
        "name": siteConfig.company.name,
        "image": `${siteConfig.company.domain}/netcom-logo.png`,
        "telephone": siteConfig.company.phone
      },
      "areaServed": { "@type": "Country", "name": "Sri Lanka" },
      "description": fullDesc
    }
  })

  // Process steps for the "How We Work" section
  const processSteps = [
    { icon: PhoneCall, title: '1. Consultation', desc: 'We discuss your requirements and assess your site.' },
    { icon: Settings, title: '2. System Design', desc: 'We plan the architecture and select the best hardware.' },
    { icon: Wrench, title: '3. Installation', desc: 'Our certified team installs and configures the system.' },
    { icon: Shield, title: '4. Handover & Support', desc: 'We test everything and provide ongoing maintenance.' }
  ]

  // FAQ Data
  const faqs = [
    { q: `How much does ${title} cost in Sri Lanka?`, a: 'The cost depends on the scale of your site and the hardware selected. We offer free site assessments to give you an accurate, no-obligation quote.' },
    { q: `Do you provide maintenance for ${title}?`, a: 'Yes. We offer annual maintenance contracts to ensure your systems run smoothly and to provide priority support in case of faults.' },
    { q: `How long does installation take?`, a: 'A standard installation usually takes 1 to 3 days, depending on the complexity of the site and cabling required.' }
  ]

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
            <span className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-blue text-white shadow-lg shadow-blue/30">
              {slug === 'cctvSolutions' ? (
                <img src="/images/cctv-icon.png" alt="CCTV" className="h-9 w-9 object-contain brightness-0 invert" />
              ) : (
                <Icon className="h-8 w-8" />
              )}
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
            <p className="mt-6 max-w-2xl text-lg text-white/70">{shortDesc}</p>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT & SIDEBAR */}
      <div className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-px">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            
            {/* LEFT SIDE: Detailed Info */}
            <div className="lg:col-span-8 space-y-12">
              
              {/* Overview */}
              <ScrollReveal>
                <h2 className="text-2xl font-bold text-navy flex items-center gap-2 mb-6">
                  <span className="w-8 h-1 bg-orange rounded-full"></span> Service Overview
                </h2>
                <p className="text-base leading-relaxed text-muted">{fullDesc}</p>
              </ScrollReveal>

              {/* Benefits & Apps */}
              <div className="grid gap-6 sm:grid-cols-2">
                <ScrollReveal delay={100}>
                  <div className="rounded-xl border border-navy/10 bg-light p-6 h-full transition-all duration-300 hover:shadow-md hover:border-blue/30">
                    <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-navy mb-5">
                      <ShieldCheck className="h-5 w-5 text-blue" /> Key Benefits
                    </h3>
                    <ul className="space-y-4">
                      {benefits.map((b, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-navy/80">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue" /> <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={200}>
                  <div className="rounded-xl border border-navy/10 bg-light p-6 h-full transition-all duration-300 hover:shadow-md hover:border-orange/30">
                    <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-navy mb-5">
                      <ShieldCheck className="h-5 w-5 text-orange" /> Typical Applications
                    </h3>
                    <ul className="space-y-4">
                      {apps.map((a, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-navy/80">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange" /> <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              </div>

              {/* What We Deliver (Features Grid) */}
              <ScrollReveal>
                <h2 className="text-2xl font-bold text-navy flex items-center gap-2 mb-6">
                  <span className="w-8 h-1 bg-orange rounded-full"></span> What We Deliver
                </h2>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {[
                    { title: 'Certified Install', icon: ShieldCheck },
                    { title: 'Quality Hardware', icon: Settings },
                    { title: 'Clean Cabling', icon: Wrench },
                    { title: 'After-Sales', icon: PhoneIcon }
                  ].map((item, i) => (
                    <div key={i} className="flex flex-col items-center justify-center p-4 rounded-xl bg-light text-center border border-navy/5">
                      <item.icon className="h-6 w-6 text-blue mb-2" />
                      <span className="text-xs font-bold text-navy">{item.title}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              {/* Process Section */}
              <ScrollReveal>
                <h2 className="text-2xl font-bold text-navy flex items-center gap-2 mb-6">
                  <span className="w-8 h-1 bg-orange rounded-full"></span> Our Process
                </h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {processSteps.map((step, i) => (
                    <div key={i} className="relative">
                      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue/10 text-blue">
                        <step.icon className="h-6 w-6" />
                      </div>
                      <h4 className="text-sm font-bold text-navy">{step.title}</h4>
                      <p className="mt-1 text-xs text-muted leading-relaxed">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              {/* FAQ Section */}
              <ScrollReveal>
                <h2 className="text-2xl font-bold text-navy flex items-center gap-2 mb-6">
                  <span className="w-8 h-1 bg-orange rounded-full"></span> Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {faqs.map((faq, i) => (
                    <div key={i} className="rounded-xl border border-navy/10 bg-white p-5">
                      <h4 className="text-base font-bold text-navy mb-2">{faq.q}</h4>
                      <p className="text-sm text-muted leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

            </div>

            {/* RIGHT SIDE: CTA Sidebar */}
            <div className="lg:col-span-4 sticky top-28">
              <ScrollReveal delay={300}>
                <div className="rounded-xl border border-navy/10 bg-white p-6 shadow-xl shadow-navy/5 overflow-hidden relative">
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
                      <a href={`tel:${siteConfig.company.phone.replace(/\s/g, '')}`} className="text-base font-bold text-navy mt-1 inline-block hover:text-blue transition-colors">
                        {siteConfig.company.phone}
                      </a>
                    </p>
                  </div>
                </div>
              </ScrollReveal>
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

      <WhatsAppTicketModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} defaultService={title} />
    </div>
  )
}