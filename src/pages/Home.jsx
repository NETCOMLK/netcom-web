import { useState, useEffect } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import Button from '../components/common/Button'
import ServiceCard from '../components/cards/ServiceCard'
import ProjectCard from '../components/cards/ProjectCard'
import TestimonialCard from '../components/cards/TestimonialCard'
import CompanyIntroVideo from '../components/sections/CompanyIntroVideo'
import ScrollReveal from '../components/common/ScrollReveal'
import useSEO from '../hooks/useSEO'
import { serviceKeys } from '../data/services'
import { projects } from '../data/projects'
import { testimonials } from '../data/customers'
import { siteConfig } from '../config/siteConfig'

// Typing Effect Component
const TypingLoop = ({ words }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentWord = words[currentWordIndex]
    const typingSpeed = isDeleting ? 30 : 70
    const pauseBeforeDelete = 2500

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(currentWord.substring(0, currentText.length + 1))
        if (currentText === currentWord) {
          setTimeout(() => setIsDeleting(true), pauseBeforeDelete)
        }
      } else {
        setCurrentText(currentWord.substring(0, currentText.length - 1))
        if (currentText === '') {
          setIsDeleting(false)
          setCurrentWordIndex((prev) => (prev + 1) % words.length)
        }
      }
    }, typingSpeed)

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentWordIndex, words])

  return (
    <span className="flex items-center text-xs sm:text-sm font-bold uppercase tracking-wider text-orange min-h-[20px]">
      {currentText}
      <span className="ml-1 inline-block w-[2px] h-[14px] bg-white animate-pulse"></span>
      <span className="invisible absolute pointer-events-none">
        {words[currentWordIndex]}
      </span>
    </span>
  )
}

export default function Home() {
  const { t } = useLang()

  useSEO({
    title: 'Enterprise IT Solutions Sri Lanka | CCTV & Networking | NETCOM',
    description: 'NETCOM IT SOLUTIONS provides professional CCTV installation, networking, access control, and complete IT solutions across Sri Lanka.',
    path: '/'
  })

  const badgeWords = [
    'IT Infrastructure',
    'Security Systems',
    'Networking Solutions',
    'CCTV Surveillance'
  ]

  return (
    <div className="w-full overflow-hidden">
      
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        
        .animate-fade-up {
          animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
        
        /* 👇 Adjusted speed for the new logos 👇 */
        .animate-marquee {
          display: flex;
          width: 200%;
          animation: marquee 25s linear infinite;
        }
        .marquee-container:hover .animate-marquee {
          animation-play-state: paused;
        }

        .hero-title {
          position: relative;
          display: inline-block;
          color: white;
          transition: color 0.3s ease;
        }
        .hero-title:hover {
          color: #e2e8f0;
        }
        .hero-title::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          transform: translateX(-100%);
          pointer-events: none;
        }
        .hero-title:hover::after {
          animation: shimmer 1.5s infinite;
        }
      `}</style>

      {/* HERO */}
      <section className="relative overflow-hidden bg-navy text-white py-12 lg:py-16">
        <div className="absolute inset-0 z-0">
          <img src="/images/projects/team.jpg" alt="NETCOM Team Background" className="h-full w-full object-cover opacity-85" />
          <div className="absolute inset-0 bg-navy/60"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent"></div>
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute right-0 top-1/2 z-0 hidden -translate-y-1/2 translate-x-[-30%] select-none whitespace-nowrap text-[120px] font-black tracking-tighter text-white/[0.03] md:block lg:text-[200px]">
          NETCOM
        </div>
        <div className="container-px relative z-10 w-full">
          <div className="max-w-3xl animate-fade-up">
            <div className="relative mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md shadow-lg shadow-black/20">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-orange"></span>
              </span>
              <TypingLoop words={badgeWords} />
            </div>
            <h1 className="hero-title cursor-default text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
              {t('home.heroTitle') || 'Smart Technology. Secure Connections.'}
            </h1>
            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-white/70">
              {t('home.heroSubtitle') || 'Professional IT infrastructure, CCTV security and networking solutions for businesses across Sri Lanka.'}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button to="/services" variant="primary" size="lg" className="w-full sm:w-auto group shadow-lg shadow-blue/20">
                {t('common.exploreServices') || 'Explore Our Services'} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button to="/contact" variant="outline" size="lg" className="w-full border-white/20 bg-white/5 text-white hover:bg-white hover:text-navy sm:w-auto">
                {t('common.contactUs') || 'Contact Us'}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CINEMATIC INTRO VIDEO */}
      <CompanyIntroVideo />

      {/* 👇 UPDATED TRUSTED BRANDS MARQUEE (2 Images, Bigger) 👇 */}
      <div className="border-b border-navy/5 bg-white py-10 marquee-container overflow-hidden">
        <p className="text-center text-xs font-bold uppercase tracking-wider text-muted mb-8">
          Our Trusted Brands
        </p>
        
        <div className="relative flex overflow-hidden">
          {/* Gradient masks for smooth fade on edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10"></div>
          
          <div className="animate-marquee items-center">
            {/* We duplicate the group twice to make the infinite scroll seamless */}
            {[1, 2].map((group) => (
              <div key={`home-brand-group-${group}`} className="flex items-center shrink-0 gap-8 px-4">
                <img 
                  src="/images/bn1.png" 
                  alt="Trusted Brands 1" 
                  /* 👇 Changed height to h-16 sm:h-24 for larger logos 👇 */
                  className="h-16 sm:h-24 w-auto max-w-none object-contain" 
                />
                <img 
                  src="/images/bn2.png" 
                  alt="Trusted Brands 2" 
                  className="h-16 sm:h-24 w-auto max-w-none object-contain" 
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* 👆 END OF MARQUEE 👆 */}

      {/* INTRO */}
      <div className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-px grid gap-12 lg:grid-cols-12 lg:items-center">
          <ScrollReveal className="lg:col-span-6">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue">{siteConfig.company.name}</p>
            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">{t('home.introTitle') || 'Built on Trust. Powered by Technology.'}</h2>
            <p className="mt-5 text-base leading-relaxed text-muted">{t('home.introText') || 'We design, install and maintain the infrastructure that keeps modern businesses secure and connected.'}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="flex gap-3"><CheckCircle2 className="h-5 w-5 text-blue shrink-0" /><span className="text-sm font-medium text-navy">Enterprise-grade hardware</span></div>
              <div className="flex gap-3"><CheckCircle2 className="h-5 w-5 text-blue shrink-0" /><span className="text-sm font-medium text-navy">Certified technicians</span></div>
              <div className="flex gap-3"><CheckCircle2 className="h-5 w-5 text-blue shrink-0" /><span className="text-sm font-medium text-navy">24/7 support available</span></div>
              <div className="flex gap-3"><CheckCircle2 className="h-5 w-5 text-blue shrink-0" /><span className="text-sm font-medium text-navy">Custom scalable designs</span></div>
            </div>
            <div className="mt-8"><Button to="/about" variant="outline">{t('common.learnMore') || 'Learn More'}</Button></div>
          </ScrollReveal>
          
          <ScrollReveal delay={200} className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl bg-gray-100 group">
               <img src="/images/cctv.jpg" alt="CCTV Installation" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* FEATURED SERVICES */}
      <div className="bg-light py-16 sm:py-20 lg:py-24">
        <div className="container-px">
          <ScrollReveal>
            <div className="mb-12 max-w-3xl mx-auto text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue">Services</p>
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">{t('home.featuredServices') || 'Featured Services'}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{t('home.featuredServicesSub') || 'Comprehensive solutions.'}</p>
            </div>
          </ScrollReveal>
          
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {serviceKeys.slice(0, 4).map((k, i) => (
              <ScrollReveal key={k} delay={i * 100}>
                <ServiceCard serviceKey={k} />
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={300}>
            <div className="mt-10 text-center">
              <Button to="/services" variant="secondary" className="group">{t('common.viewAll') || 'View All'} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Button>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* WHY CHOOSE */}
      <div className="bg-navy py-16 sm:py-20 lg:py-24">
        <div className="container-px grid gap-12 lg:grid-cols-2 lg:items-center">
          <ScrollReveal>
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/10 sm:aspect-video lg:aspect-square bg-navy/50 group">
               <img src="/images/network.jpg" alt="Network Cabling" className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{t('home.whyTitle') || 'Why Choose NETCOM'}</h2>
            <p className="mt-4 text-lg text-white/70">{t('home.whySub') || 'We combine technical expertise with dependable service.'}</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {['experience', 'quality', 'support', 'tailored'].map((k) => (
                 <div key={k} className="group">
                   <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-orange/20 text-orange transition-transform group-hover:scale-110 group-hover:bg-orange group-hover:text-white"><CheckCircle2 className="h-5 w-5" /></div>
                   <h3 className="text-base font-bold text-white">{t(`home.why.${k}`) || k}</h3>
                   <p className="mt-1 text-sm text-white/60">{t(`home.why.${k}Text`) || 'Description.'}</p>
                 </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* PROJECTS */}
      <div className="bg-light py-16 sm:py-20 lg:py-24">
        <div className="container-px">
          <ScrollReveal>
            <div className="mb-12 max-w-3xl mx-auto text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue">Portfolio</p>
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">{t('home.projectsTitle') || 'Featured Projects'}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{t('home.projectsSub') || 'A snapshot of the work we deliver.'}</p>
            </div>
          </ScrollReveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
            {projects.slice(0, 3).map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 100} className="h-full">
                <ProjectCard project={p} />
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={300}>
            <div className="mt-10 text-center">
              <Button to="/projects" variant="outline" className="group">{t('common.viewAll') || 'View All'} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Button>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* MID-PAGE CTA BANNER */}
      <section className="bg-blue py-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.8)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
        <ScrollReveal className="container-px relative z-10 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-xl font-bold text-white sm:text-2xl">Need a custom IT solution for your business?</h2>
            <p className="mt-1 text-blue-100 text-sm">Contact our engineers today for a free consultation.</p>
          </div>
          <Button to="/contact" variant="orange" size="md" className="shrink-0 shadow-lg shadow-black/20 hover:scale-105 transition-transform">Request a Quote</Button>
        </ScrollReveal>
      </section>

      {/* TESTIMONIALS */}
      <div className="bg-light py-16 sm:py-20 lg:py-24">
        <div className="container-px">
          <ScrollReveal>
            <div className="mb-12 max-w-3xl mx-auto text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue">Testimonials</p>
              <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">{t('home.testimonialsTitle') || 'What Our Customers Say'}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{t('home.testimonialsSub') || 'Building long-term relationships.'}</p>
            </div>
          </ScrollReveal>
          
          <div className={`mx-auto grid gap-6 ${testimonials.length === 1 ? 'max-w-3xl' : 'sm:grid-cols-2 max-w-5xl'} auto-rows-fr`}>
            {testimonials.slice(0, 2).map((item, i) => (
              <ScrollReveal key={i} delay={i * 150} className="h-full">
                <TestimonialCard item={item} />
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={300}>
            <div className="mt-12 text-center">
              <Button to="/customers" variant="outline" className="group">View All Reviews <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Button>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-navy py-16 sm:py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(22,75,255,0.15),transparent_70%)]"></div>
        <ScrollReveal className="container-px mx-auto max-w-3xl text-center relative z-10">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{t('home.ctaTitle') || 'Ready to Secure Your Business?'}</h2>
          <p className="mt-4 text-sm leading-relaxed text-white/70">{t('home.ctaText') || 'Talk to our team about your CCTV, networking or IT infrastructure requirements.'}</p>
          <div className="mt-8 flex justify-center">
            <Button to="/contact" variant="orange" size="lg" className="shadow-lg shadow-orange/20 hover:scale-105 transition-transform">{t('common.getInTouch') || 'Get in Touch'}</Button>
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}