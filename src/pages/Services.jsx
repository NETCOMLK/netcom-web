import { useState } from 'react'
import { useLang } from '../context/LanguageContext'
import ServiceCard from '../components/cards/ServiceCard'
import WhatsAppTicketModal from '../components/forms/WhatsAppTicketModal'
import FAQSection from '../components/sections/FAQSection'
import ScrollReveal from '../components/common/ScrollReveal' // 👈 Imported
import useSEO from '../hooks/useSEO' // 👈 Imported
import { serviceKeys } from '../data/services'
import { ShieldCheck, Network, Users, Headphones, MessageCircle } from 'lucide-react'

export default function Services() {
  const { t } = useLang()
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  // 👈 Added useSEO
  useSEO({
    title: 'IT, CCTV & Networking Services Sri Lanka | NETCOM',
    description: 'Explore our comprehensive IT services including CCTV solutions, network infrastructure, access control, PABX systems, and IT consultancy.',
    path: '/services'
  })
  
  return (
    <div className="w-full overflow-hidden">
      
      {/* 👇 ADDED CSS HERE 👇 */}
      <style>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-up { animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
        .delay-200 { animation-delay: 200ms; }
      `}</style>

      {/* HERO */}
      <div className="relative bg-navy text-white py-24 lg:py-32 overflow-hidden min-h-[300x] flex items-center">
        <div className="absolute inset-0 z-0">
          <img src="/images/hero-bg.jpg" alt="Services" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-transparent"></div>
        </div>
        
        <div className="container-px relative z-10 w-full">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            
            {/* 👇 ADDED animate-fade-up HERE 👇 */}
            <div className="animate-fade-up">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-orange">Our Expertise</p>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl max-w-3xl">
                {t('services.heroTitle') || 'Comprehensive IT & Security Solutions'}
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-white/70">
                {t('services.heroSub') || 'Delivering enterprise-grade infrastructure, advanced surveillance, and reliable networking tailored to your business needs.'}
              </p>
            </div>

            {/* 👇 ADDED animate-fade-up delay-200 HERE 👇 */}
            <div className="grid gap-4 sm:grid-cols-2 lg:ml-auto lg:max-w-md animate-fade-up delay-200">
              {[
                { Icon: ShieldCheck, label: 'Advanced CCTV', desc: 'IP & Analog Surveillance' },
                { Icon: Network, label: 'Networking', desc: 'Structured Cabling & Wi-Fi' },
                { Icon: Users, label: 'Access Control', desc: 'Biometric & Smart Entry' },
                { Icon: Headphones, label: 'IT Consultancy', desc: 'Strategic Infrastructure' }
              ].map(({ Icon, label, desc }) => (
                <div key={label} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:-translate-y-1 hover:border-blue/30">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue/20 text-blue transition-colors group-hover:bg-blue group-hover:text-white"><Icon className="h-6 w-6" /></span>
                  <div>
                    <h3 className="text-sm font-bold text-white">{label}</h3>
                    <p className="text-xs text-white/60 mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SERVICES GRID */}
      <div className="relative bg-light py-16 sm:py-20 lg:py-24">
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_center,rgba(16,27,50,1)_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        <div className="container-px relative z-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serviceKeys.map((k, i) => (
              <ScrollReveal key={k} delay={(i % 3) * 100}>
                <ServiceCard serviceKey={k} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ SECTION */}
      <FAQSection />

      {/* WHATSAPP TICKET CTA */}
      <div className="bg-white py-16">
        <ScrollReveal className="container-px max-w-4xl mx-auto">
          <div className="rounded-3xl bg-navy p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,211,102,0.15),transparent_70%)]"></div>
            <div className="relative z-10">
              <h2 className="text-3xl font-bold text-white mb-4">Require Immediate Technical Support?</h2>
              <p className="text-white/70 mb-8 max-w-xl mx-auto">Skip the forms. Log a service ticket directly to our engineering team on WhatsApp and receive a rapid response.</p>
              <button onClick={() => setIsModalOpen(true)} className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-8 py-4 text-lg font-bold text-white shadow-lg shadow-[#25D366]/30 transition-transform hover:scale-105">
                <MessageCircle className="h-6 w-6" /> Open Service Ticket
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* THE MODAL */}
      <WhatsAppTicketModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}