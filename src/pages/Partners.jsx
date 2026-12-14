import { useLang } from '../context/LanguageContext'
import PartnerCard from '../components/cards/PartnerCard'
import PartnerForm from '../components/forms/PartnerForm'
import ScrollReveal from '../components/common/ScrollReveal'
import useSEO from '../hooks/useSEO'
import { partners, brands } from '../data/partners'
import { ShieldCheck, TrendingUp, Headphones, Globe, Network, Camera, Phone, Lock, Monitor, Video } from 'lucide-react'

export default function Partners() {
  const { t } = useLang()
  
  // Dynamic SEO for the Partners page
  useSEO({
    title: 'Technology Partners | Authorized Dealer | NETCOM',
    description: 'NETCOM is an authorized dealer for global brands including Dahua, Hikvision, TP-Link, and ZKTeco, supplying genuine IT and security hardware in Sri Lanka.',
    path: '/partners'
  })
  
  // Categorized Brands with Image Paths
  const brandCategories = [
    {
      title: "CCTV Surveillance",
      icon: Camera,
      brands: [
        { name: "Hikvision", img: "/images/brands/hikvision.png" },
        { name: "VSTARCAM", img: "/images/brands/vstar.jpg" },
        { name: "unv", img: "/images/brands/unv.png" },
        { name: "imou", img: "/images/brands/imou.png" },
        { name: "ezviz", img: "/images/brands/ezviz.png" },
        { name: "HikCentral Pro", img: "/images/brands/hikcentral.png" }
      ]
    },
    {
      title: "Networking",
      icon: Network,
      brands: [
        { name: "Omada", img: "/images/omada.png" },
        { name: "Ruijie | Reyee", img: "/images/ruijie.png" },
        { name: "Supermicro", img: "/images/supermicro.jpg" },
        { name: "Premium Line", img: "/images/brands/premiumline.png" },
        { name: "3M", img: "/images/brands/3m.png" },
        { name: "commscope", img: "/images/brands/commscope.png" }
      ]
    },
    {
      title: "PABX System",
      icon: Phone,
      brands: [
        { name: "Cestech", img: "/images/brands/cestech.jpg" },
        { name: "NEC", img: "/images/brands/nec.png" },
        { name: "Panasonic", img: "/images/brands/panasonic.png" },
        { name: "Grandstream", img: "/images/brands/grandstream.png" }
      ]
    },
    {
      title: "Access Control & Attendance",
      icon: Lock,
      brands: [
        { name: "ZKTeco", img: "/images/partners/ZKT.jpg" },
        { name: "Hikvision", img: "/images/brands/hikvision.png" },
        { name: "Dahua", img: "/images/partners/dahua.png" }
      ]
    },
    {
      title: "Smart Office / Home",
      icon: Monitor,
      brands: [
        { name: "Dahua", img: "/images/partners/dahua.png" },
        { name: "Hikvision", img: "/images/brands/hikvision.png" },
        { name: "HikCentral Pro", img: "/images/brands/hikcentral.png" }
      ]
    },
    {
      title: "Video Conferencing",
      icon: Video,
      brands: [
        { name: "Logitech", img: "/images/brands/logitech.jpg" }
      ]
    }
  ]

   return (
    <div className="w-full bg-slate-50 overflow-hidden">
      
      {/* 👇 ADDED CSS HERE 👇 */}
      <style>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-up { animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
        .delay-200 { animation-delay: 200ms; }
      `}</style>

      {/* HERO */}
      <div className="relative bg-navy text-white py-24 lg:py-32 overflow-hidden min-h-[300px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img src="/images/hero-bg.jpg" alt="Partners" className="h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-transparent"></div>
        </div>
        
        <div className="container-px relative z-10 w-full">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="animate-fade-up">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-orange">Partners & Brands</p>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl max-w-3xl">{t('partners.heroTitle') || 'Technology Partners'}</h1>
              <p className="mt-6 max-w-2xl text-lg text-white/70">{t('partners.heroSub') || 'Working with the world’s leading technology providers to deliver reliable, enterprise-grade solutions.'}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:ml-auto lg:max-w-md animate-fade-up delay-200">
              {[
                { Icon: ShieldCheck, label: 'Genuine Products', desc: '100% authentic hardware' },
                { Icon: TrendingUp, label: 'Competitive Pricing', desc: 'Best market rates' },
                { Icon: Headphones, label: 'Priority Support', desc: 'Direct manufacturer backing' },
                { Icon: Globe, label: 'Global Network', desc: 'Top-tier technology partners' }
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

      {/* AUTHORIZED PARTNERS (Official Logos) */}
      <div className="bg-white py-20 lg:py-24 border-b border-navy/5">
        <div className="container-px">
          <ScrollReveal>
            <div className="mb-16 text-center max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-navy">Authorized Technology Partners</h2>
              <p className="mt-4 text-muted">We are proud to be authorized dealers and resellers for these global industry leaders.</p>
            </div>
          </ScrollReveal>
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
            {partners.map((p, i) => (
              <ScrollReveal key={p.id} delay={(i % 4) * 100}>
                <PartnerCard partner={p} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* TECHNOLOGY ECOSYSTEM (Unified Categorized Grid) */}
      <div className="bg-navy py-20 lg:py-28 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue/10 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="container-px relative z-10">
          <ScrollReveal>
            <div className="mb-16 text-center max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-white">Our Technology Ecosystem</h2>
              <p className="mt-4 text-white/60">We supply, install, and configure high-quality hardware and software across multiple technology categories.</p>
            </div>
          </ScrollReveal>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {brandCategories.map((category, index) => (
              <ScrollReveal key={index} delay={(index % 3) * 100}>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-blue/30 h-full">
                  
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-blue/20 text-blue">
                      <category.icon className="h-6 w-6" />
                    </span>
                    <h3 className="text-lg font-bold text-white">{category.title}</h3>
                  </div>
                  
                  {/* Logo Grid */}
                  <div className="grid grid-cols-3 gap-3">
                    {category.brands.map((brand) => (
                      <div key={brand.name} className="group relative flex h-20 w-full items-center justify-center overflow-hidden rounded-xl border border-white/5 bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue/20">
                        {brand.img ? (
                          <img 
                            src={brand.img} 
                            alt={brand.name} 
                            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110" 
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.parentElement.innerHTML = `<span class="text-[10px] font-bold text-navy/50 group-hover:text-blue transition-colors text-center">${brand.name}</span>`;
                            }}
                          />
                        ) : (
                          <span className="text-[10px] font-bold uppercase tracking-wider text-navy/50 group-hover:text-blue transition-colors text-center">{brand.name}</span>
                        )}
                      </div>
                    ))}
                  </div>
                  
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* ALL BRANDS WE SUPPLY GRID */}
      <div className="bg-light py-16 sm:py-20 lg:py-24">
        <div className="container-px">
          <ScrollReveal>
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-navy">{t('partners.brandsTitle') || 'All Brands We Supply'}</h2>
              <p className="mt-4 text-muted max-w-2xl mx-auto">{t('partners.brandsText') || 'We supply and install high-quality IT hardware from these trusted global brands.'}</p>
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 max-w-6xl mx-auto">
            {brands.map((b, i) => (
              <ScrollReveal key={b.id} delay={(i % 5) * 50}>
                <div className="group relative flex h-28 w-full items-center justify-center overflow-hidden rounded-xl border border-navy/5 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue/30 hover:shadow-md cursor-pointer">
                  {b.image ? (
                    <img src={b.image} alt={b.name} className="h-full w-full object-contain opacity-70 grayscale transition-all duration-300 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0" onError={(e) => { e.target.style.display = 'none'; e.target.parentElement.innerHTML = `<span class="text-lg font-bold text-navy/50 group-hover:text-blue transition-colors text-center px-2">${b.name}</span>`; }} />
                  ) : (
                    <span className="text-lg font-bold uppercase tracking-wider text-navy/50 group-hover:text-blue transition-colors text-center px-2">{b.name}</span>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* BECOME A PARTNER FORM */}
      <div className="bg-slate-50 py-20 lg:py-24 border-t border-navy/5">
        <div className="container-px max-w-4xl">
          <ScrollReveal>
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-navy">{t('partners.becomeTitle') || 'Become a Partner'}</h2>
              <p className="mt-4 text-muted max-w-2xl mx-auto">{t('partners.becomeText') || "Interested in partnering with NETCOM? We're open to working with technology providers who share our commitment to quality."}</p>
            </div>
          </ScrollReveal>
          
          <ScrollReveal delay={200}>
            <div className="rounded-3xl border border-navy/10 bg-white p-8 shadow-xl sm:p-12">
              <h3 className="mb-8 text-2xl font-bold text-navy">{t('partners.formTitle') || 'Partnership Inquiry'}</h3>
              <PartnerForm />
            </div>
          </ScrollReveal>
        </div>
      </div>
      
    </div>
  )
}