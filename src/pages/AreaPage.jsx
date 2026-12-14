import { useParams, Link } from 'react-router-dom'
import useSEO from '../hooks/useSEO'
import Button from '../components/common/Button'
import { MapPin, CheckCircle2, ShieldCheck, PhoneCall } from 'lucide-react'
import { buildWhatsAppLink } from '../config/siteConfig'

// 👇 UNIQUE CONTENT FOR EVERY CITY 👇
const AREA_DATA = {
  colombo: { 
    name: 'Colombo', 
    desc: 'Commercial Capital',
    intro: 'As the commercial hub of Sri Lanka, Colombo businesses demand enterprise-grade security. NETCOM provides high-definition CCTV and robust network infrastructure for corporate offices and retail chains in Colombo.',
    localNote: 'We understand the specific power challenges in Colombo high-rises and install UPS systems to guarantee your cameras stay online during outages.',
    image: '/images/areas/colombo.jpg'
  },
  kandy: { 
    name: 'Kandy', 
    desc: 'Central Province Hub',
    intro: 'Serving the hill capital, NETCOM delivers specialized security and networking solutions for Kandy hotels, retail shops, and educational institutions.',
    localNote: 'Given Kandy\'s frequent thunderstorms, we highly recommend surge protectors and IP67 weatherproof cameras for all outdoor installations.',
    image: '/images/areas/kandy.jpg'
  },
  mawanella: { 
    name: 'Mawanella', 
    desc: 'Sabaragamuwa Province',
    intro: 'Headquartered in Mawanella, NETCOM is the leading IT infrastructure provider in the region. We offer rapid on-site support for all businesses in and around Mawanella.',
    localNote: 'Because our main office is here, we offer the fastest response times for CCTV repairs and network troubleshooting in Mawanella.',
    image: '/images/areas/mawanella.jpg'
  },
  kegalle: { 
    name: 'Kegalle', 
    desc: 'Sabaragamuwa Province',
    intro: 'NETCOM supports the growing commercial sector in Kegalle with reliable CCTV and structured cabling solutions.',
    localNote: 'We provide regular maintenance contracts for factories and large retail outlets in Kegalle to ensure 100% uptime.',
    image: '/images/areas/kegalle.jpg'
  }
}

export default function AreaPage() {
  const { city } = useParams()
  const area = AREA_DATA[city?.toLowerCase()]

  useSEO({
    title: `CCTV & IT Solutions in ${area?.name || 'Sri Lanka'} | NETCOM`,
    description: `Looking for CCTV installation or IT support in ${area?.name}? NETCOM provides professional security, networking, and access control for ${area?.desc} businesses.`,
    path: `/areas/${city}`
  })

  if (!area) return <div className="p-20 text-center text-navy font-bold">Area not found.</div>

  return (
    <div className="bg-light min-h-screen">
      {/* HERO */}
      <div className="relative bg-navy py-24 lg:py-32 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/hero-bg.jpg" alt={area.name} className="h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-transparent"></div>
        </div>
        <div className="container-px relative z-10 text-center">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-orange">
            <MapPin className="h-3 w-3" /> Serving {area.name}
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
            IT & CCTV Solutions in {area.name}
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">{area.intro}</p>
        </div>
      </div>
      
      {/* CONTENT */}
      <div className="container-px py-16 sm:py-24 max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <div>
            <h2 className="text-3xl font-bold text-navy mb-6">Why {area.name} businesses choose NETCOM</h2>
            <ul className="space-y-4 mb-8">
              <li className="flex gap-3 text-navy/80"><CheckCircle2 className="text-blue shrink-0 h-6 w-6" /> <span>Authorized dealer for Hikvision, Dahua, and ZKTeco.</span></li>
              <li className="flex gap-3 text-navy/80"><CheckCircle2 className="text-blue shrink-0 h-6 w-6" /> <span>Certified engineers available for on-site support.</span></li>
              <li className="flex gap-3 text-navy/80"><CheckCircle2 className="text-blue shrink-0 h-6 w-6" /> <span>Structured cabling and enterprise Wi-Fi deployment.</span></li>
            </ul>

            <div className="rounded-2xl bg-blue/5 border-l-4 border-blue p-6 mb-8">
              <h4 className="flex items-center gap-2 text-sm font-bold text-blue uppercase tracking-wider mb-2">
                <ShieldCheck className="h-4 w-4" /> Local Insight
              </h4>
              <p className="text-slate-700 italic">{area.localNote}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="card p-8 bg-white rounded-3xl shadow-xl text-center">
              <h3 className="text-xl font-bold text-navy mb-2">Need a free site assessment in {area.name}?</h3>
              <p className="text-sm text-muted mb-6">Our engineers can visit your premises to design the perfect security system.</p>
              <div className="space-y-3">
                <Button to="/contact" variant="primary" className="w-full">
                  <PhoneCall className="h-4 w-4" /> Request a Quote
                </Button>
                <Button href={buildWhatsAppLink(`Hello NETCOM, I need a site assessment in ${area.name}.`)} variant="outline" className="w-full">
                  WhatsApp Us
                </Button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}