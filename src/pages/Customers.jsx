import { useState } from 'react'
import { useLang } from '../context/LanguageContext'
import { CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react'
import Button from '../components/common/Button'
import { corporateClients, textClients } from '../data/customers'

export default function Customers() {
  const { t } = useLang()
  
  // State to control the mobile view
  const [showAllClients, setShowAllClients] = useState(false)

  return (
    <div className="w-full overflow-hidden">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: 200%;
          animation: marquee 35s linear infinite;
        }
        .marquee-container:hover .animate-marquee {
          animation-play-state: paused;
        }
      `}</style>

      {/* HERO */}
      <div className="relative bg-navy text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/hero-bg.jpg" alt="Customers" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent"></div>
        </div>
        <div className="container-px relative z-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-orange">Our Customers</p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl max-w-3xl">
            Trusted by Over 100+ Businesses
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70">
            From leading corporate brands to residential clients, we deliver reliable IT, security, and networking solutions across Sri Lanka.
          </p>
        </div>
      </div>

      {/* LOGO MARQUEE */}
      <div className="bg-white py-12 marquee-container overflow-hidden border-b border-navy/5">
        <p className="text-center text-xs font-bold uppercase tracking-wider text-muted mb-8">
          Trusted by Leading Brands
        </p>
        <div className="relative flex overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10"></div>
          <div className="animate-marquee items-center">
            {[1, 10].map((group) => (
              <div key={`client-logo-group-${group}`} className="flex items-center shrink-0">
                <img 
                  src="/images/cn1.png" 
                  alt="Client Logos" 
                  className="h-16 sm:h-20 w-auto max-w-none object-contain" 
                />
                <img 
                  src="/images/cn2.png" 
                  alt="Client Logos" 
                  className="h-16 sm:h-20 w-auto max-w-none object-contain" 
                />
                <img 
                  src="/images/cn3.png" 
                  alt="Client Logos" 
                  className="h-16 sm:h-20 w-auto max-w-none object-contain" 
                />
                <img 
                  src="/images/cn4.jpg" 
                  alt="Client Logos" 
                  className="h-16 sm:h-20 w-auto max-w-none object-contain" 
                />
                <img 
                  src="/images/cn5.png" 
                  alt="Client Logos" 
                  className="h-16 sm:h-20 w-auto max-w-none object-contain" 
                />
                <img 
                  src="/images/cn6.png" 
                  alt="Client Logos" 
                  className="h-16 sm:h-20 w-auto max-w-none object-contain" 
                />
                <img 
                  src="/images/cn7.png" 
                  alt="Client Logos" 
                  className="h-16 sm:h-20 w-auto max-w-none object-contain" 
                />
                <img 
                  src="/images/cn8.png" 
                  alt="Client Logos" 
                  className="h-16 sm:h-20 w-auto max-w-none object-contain" 
                />
                <img 
                  src="/images/cn9.png" 
                  alt="Client Logos" 
                  className="h-16 sm:h-20 w-auto max-w-none object-contain" 
                />
                <img 
                  src="/images/cn10.png" 
                  alt="Client Logos" 
                  className="h-16 sm:h-20 w-auto max-w-none object-contain" 
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      
      <div className="bg-light py-16 sm:py-20 lg:py-24">
        <div className="container-px">
          <div className="mb-12 max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">Our Work in Action</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">Real installations from our recent projects.</p>
          </div>
          
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="overflow-hidden rounded-xl shadow-md group">
              <img src="/images/projects/rack2.jpeg" alt="Server Rack" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="overflow-hidden rounded-xl shadow-md group">
              <img src="/images/projects/biometric.jpeg" alt="Biometric Access" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="overflow-hidden rounded-xl shadow-md group">
              <img src="/images/projects/cctv.jpeg" alt="CCTV Camera" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="overflow-hidden rounded-xl shadow-md group">
              <img src="/images/projects/building-wiring.jpg" alt="Building Wiring" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
          </div>
        </div>
      </div>

      
      <div className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-px">
          {/* <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">Our Client Directory</h2>
            <p className="mt-4 text-muted max-w-2xl mx-auto">A selection of the businesses and residences that trust NETCOM.</p>
          </div> */}
          
        
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-8 space-y-2">
            
           
            <div className="hidden sm:block">
               {textClients.map((client, index) => (
                  <div key={`desktop-${index}`} className="flex items-start gap-2 text-sm text-navy/70 break-inside-avoid py-1 mb-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-blue mt-0.5" />
                    <span>{client}</span>
                  </div>
                ))}
            </div>

           
            <div className="sm:hidden">
              {(showAllClients ? textClients : textClients.slice(0, 10)).map((client, index) => (
                <div key={`mobile-${index}`} className="flex items-start gap-2 text-sm text-navy/70 py-1">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue mt-0.5" />
                  <span>{client}</span>
                </div>
              ))}
            </div>

          </div>

          
          <div className="mt-10 flex justify-center sm:hidden">
            <button
              onClick={() => setShowAllClients(!showAllClients)}
              className="flex items-center gap-2 rounded-full border border-navy/20 bg-white px-6 py-2 text-sm font-semibold text-navy transition-colors hover:bg-light"
            >
              {showAllClients ? (
                <>Show Less <ChevronUp className="h-4 w-4" /></>
              ) : (
                <>Show All Clients <ChevronDown className="h-4 w-4" /></>
              )}
            </button>
          </div>
          

        </div>
      </div>

     
      <div className="bg-navy py-16 text-center">
        <div className="container-px max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-white">Become Our Next Satisfied Customer</h2>
          <p className="mt-4 text-white/70">Talk to our team about your IT, security, or networking requirements today.</p>
          <div className="mt-8 flex justify-center">
            <Button to="/contact" variant="orange" size="lg" className="shadow-lg hover:scale-105 transition-transform">
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}