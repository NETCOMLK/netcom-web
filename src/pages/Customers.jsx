import { useState } from 'react'
import { useLang } from '../context/LanguageContext'
import { Building2, MapPin, Calendar, Briefcase } from 'lucide-react'
import Button from '../components/common/Button'
import TestimonialCard from '../components/cards/TestimonialCard'
import ScrollReveal from '../components/common/ScrollReveal'
import useSEO from '../hooks/useSEO'
import { testimonials } from '../data/customers'

export default function Customers() {
  const { t } = useLang()

  useSEO({
    title: 'Our Customers | Trusted IT Solutions Sri Lanka | NETCOM',
    description: 'Discover why over 1000+ businesses and residences across Sri Lanka trust NETCOM for their IT security and networking needs.',
    path: '/customers'
  })

  return (
    <div className="w-full overflow-hidden">
      <style>{`
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-marquee { display: flex; width: 200%; animation: marquee 35s linear infinite; }
        .marquee-container:hover .animate-marquee { animation-play-state: paused; }
        .animate-fade-up { animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
        .delay-200 { animation-delay: 200ms; }
      `}</style>

      {/* HERO */}
      <div className="relative bg-navy text-white py-24 lg:py-32 overflow-hidden min-h-[300px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img src="/images/hero-bg.jpg" alt="Customers" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-transparent"></div>
        </div>
        
        <div className="container-px relative z-10 w-full">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="animate-fade-up">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-orange">Our Customers</p>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl max-w-3xl">
                Trusted by Over 100+ Businesses
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-white/70">
                From leading corporate brands to residential clients, we deliver reliable IT, security, and networking solutions across Sri Lanka.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:ml-auto lg:max-w-md animate-fade-up delay-200">
              {[
                { Icon: Building2, label: '100+', desc: 'Corporate Clients' },
                { Icon: MapPin, label: '25', desc: 'Districts Covered' },
                { Icon: Calendar, label: '17+', desc: 'Years of Service' },
                { Icon: Briefcase, label: '1000+', desc: 'Completed Projects' }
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

      {/* 👇 UPDATED LOGO MARQUEE 👇 */}
      <div className="bg-white py-12 marquee-container overflow-hidden border-b border-navy/5">
        <p className="text-center text-xs font-bold uppercase tracking-wider text-muted mb-8">Trusted by Leading Brands</p>
        <div className="relative flex overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10"></div>
          
          <div className="animate-marquee items-center">
            {[1, 2].map((group) => (
              <div key={`client-logo-group-${group}`} className="flex items-center shrink-0 gap-8 px-4">
                <img src="/images/cn1.png" alt="Client Logo 1" className="h-16 sm:h-20 w-auto max-w-none object-contain" />
                <img src="/images/cn2.png" alt="Client Logo 2" className="h-16 sm:h-20 w-auto max-w-none object-contain" />
                <img src="/images/cn3.png" alt="Client Logo 3" className="h-16 sm:h-20 w-auto max-w-none object-contain" />
                <img src="/images/cn4.jpg" alt="Client Logo 4" className="h-16 sm:h-20 w-auto max-w-none object-contain" />
                <img src="/images/cn5.png" alt="Client Logo 5" className="h-16 sm:h-20 w-auto max-w-none object-contain" />
                <img src="/images/cn6.png" alt="Client Logo 6" className="h-16 sm:h-20 w-auto max-w-none object-contain" />
                <img src="/images/cn7.png" alt="Client Logo 7" className="h-16 sm:h-20 w-auto max-w-none object-contain" />
                <img src="/images/cn8.png" alt="Client Logo 8" className="h-16 sm:h-20 w-auto max-w-none object-contain" />
                <img src="/images/cn9.png" alt="Client Logo 9" className="h-16 sm:h-20 w-auto max-w-none object-contain" />
                <img src="/images/cn10.png" alt="Client Logo 10" className="h-16 sm:h-20 w-auto max-w-none object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* 👆 END OF LOGO MARQUEE 👆 */}

      {/* 👇 NEW PROJECT GRID 👇 */}
      <div className="bg-light py-16 sm:py-20 lg:py-24">
        <div className="container-px">
          <ScrollReveal>
            <div className="mb-12 max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">Our Work in Action</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">Real installations from our recent projects.</p>
            </div>
          </ScrollReveal>
          
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <ScrollReveal delay={0}>
              <div className="overflow-hidden rounded-xl shadow-md group">
                <img src="/images/projects/rack2.jpeg" alt="Server Rack" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <div className="overflow-hidden rounded-xl shadow-md group">
                <img src="/images/projects/biometric.jpeg" alt="Biometric Access" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div className="overflow-hidden rounded-xl shadow-md group">
                <img src="/images/projects/cctv.jpeg" alt="CCTV Camera" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <div className="overflow-hidden rounded-xl shadow-md group">
                <img src="/images/projects/building-wiring.jpg" alt="Building Wiring" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
      {/* 👆 END OF PROJECT GRID 👆 */}

      {/* TESTIMONIALS SECTION */}
      <div className="bg-light py-16 sm:py-20 lg:py-24 relative overflow-hidden border-t border-navy/5">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="container-px relative z-10">
          <ScrollReveal>
            <div className="mb-12 max-w-3xl mx-auto text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue">Testimonials</p>
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">What Our Customers Say</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">Read reviews from our valued clients and partners.</p>
            </div>
          </ScrollReveal>
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto auto-rows-fr">
            {testimonials.map((item, i) => (
              <ScrollReveal key={i} delay={(i % 3) * 100} className="h-full">
                <TestimonialCard item={item} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-white py-16 text-center border-t border-navy/10">
        <ScrollReveal className="container-px max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-navy">Become Our Next Satisfied Customer</h2>
          <p className="mt-4 text-muted">Talk to our team about your IT, security, or networking requirements today.</p>
          <div className="mt-8 flex justify-center">
            <Button to="/contact" variant="orange" size="lg" className="shadow-lg shadow-orange/20 hover:scale-105 transition-transform">Contact Us</Button>
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}