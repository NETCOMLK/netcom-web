import { useState } from 'react'
import { useLang } from '../context/LanguageContext'
import ServiceCard from '../components/cards/ServiceCard'
import WhatsAppTicketModal from '../components/forms/WhatsAppTicketModal'
import { serviceKeys } from '../data/services'
import { MessageCircle } from 'lucide-react'

export default function Services() {
  const { t } = useLang()
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  return (
    <div className="w-full">
      {/* HERO */}
      <div className="relative bg-navy text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/hero-bg.jpg" alt="Services" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent"></div>
        </div>
        <div className="container-px relative z-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-orange">Services</p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl max-w-3xl">
            {t('services.heroTitle') || 'Our Services'}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70">
            {t('services.heroSub') || 'End-to-end IT infrastructure, security and networking solutions.'}
          </p>
        </div>
      </div>

      {/* SERVICES GRID */}
      <div className="relative bg-light py-16 sm:py-20 lg:py-24">
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_center,rgba(16,27,50,1)_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        <div className="container-px relative z-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serviceKeys.map((k) => <ServiceCard key={k} serviceKey={k} />)}
          </div>
        </div>
      </div>

      {/* QUICK WHATSAPP TICKET CTA */}
      <div className="bg-white py-16">
        <div className="container-px max-w-4xl mx-auto">
          <div className="rounded-3xl bg-navy p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(37,211,102,0.15),transparent_70%)]"></div>
            <div className="relative z-10">
              <h2 className="text-3xl font-bold text-white mb-4">Need immediate assistance?</h2>
              <p className="text-white/70 mb-8 max-w-xl mx-auto">
                Skip the forms. Send your service request directly to our technical team on WhatsApp and get a fast response.
              </p>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-8 py-4 text-lg font-bold text-white shadow-lg shadow-[#25D366]/30 transition-transform hover:scale-105"
              >
                <MessageCircle className="h-6 w-6" /> Open Service Ticket
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* THE MODAL */}
      <WhatsAppTicketModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  )
}