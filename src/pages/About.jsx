import { useState, useEffect } from 'react'
import { Target, Eye, ShieldCheck, BadgeCheck, HeartHandshake, Sparkles, CheckCircle2, Users, Shield, Briefcase, Network, Quote, Calendar, Building } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import Button from '../components/common/Button'

const CountUp = ({ end, duration = 1500 }) => {
  const [count, setCount] = useState(0)
  useEffect(() => {
    let startTime = null
    let animationFrame = null
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = timestamp - startTime
      const currentCount = Math.min(Math.floor((progress / duration) * end), end)
      setCount(currentCount)
      if (progress < duration) animationFrame = requestAnimationFrame(animate)
    }
    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration])
  return <span>{count}</span>
}

export default function About() {
  const { t } = useLang()

  const milestones = [
    { year: '2008', title: 'Company Founded', desc: 'Established with a vision to provide cutting-edge IT solutions.' },
    { year: '2010', title: 'First Projects', desc: 'Completed several small-scale CCTV and networking projects.' },
    { year: '2012', title: 'Service Expansion', desc: 'Introduced structured cabling & advanced networking services.' },
    { year: '2013', title: 'Partnerships', desc: 'Started partnerships with world-leading network and CCTV brands.' },
    { year: '2014', title: 'Major Project', desc: 'Delivered our first large-scale corporate surveillance & networking solution.' },
    { year: '2017', title: 'Nationwide Growth', desc: 'Expanded operations across multiple cities, gaining a nationwide client base.' },
    { year: '2018', title: 'IT Integration', desc: 'Added servers, cloud, and system integration services for businesses.' },
    { year: '2020', title: 'Cloud Solutions', desc: 'Launched cloud-based CCTV monitoring, remote IT support & managed services.' },
    { year: '2022', title: 'Certified Expertise', desc: 'Team trained & certified through global industry exams.' },
    { year: '2025', title: 'Ongoing Success', desc: 'Serving over 1000 clients with trusted IT & security solutions.' },
  ]

  return (
    <div className="w-full overflow-hidden">
      <style>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-up { animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
        .delay-400 { animation-delay: 400ms; }
      `}</style>

      {/* HERO */}
      <div className="relative bg-navy text-white py-24 lg:py-32 overflow-hidden min-h-[300px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img src="/images/hero-bg.jpg" alt="About NETCOM" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-transparent"></div>
        </div>
        
        <div className="container-px relative z-10 w-full">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            
            <div className="animate-fade-up">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-orange">About Us</p>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl max-w-3xl">
                {t('about.heroTitle') || 'About NETCOM IT SOLUTIONS'}
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-white/70">
                {t('about.heroSub') || 'Empowering Businesses with Smarter Technology Solutions.'}
              </p>
            </div>

            {/* Right Side: 4 Glass Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:ml-auto lg:max-w-md animate-fade-up delay-200">
              {[
                { Icon: Calendar, label: '17+ Years', desc: 'Industry Experience' },
                { Icon: Users, label: '1000+ Clients', desc: 'Nationwide Trust' },
                { Icon: Building, label: '25 Districts', desc: 'Islandwide Coverage' },
                { Icon: CheckCircle2, label: '100% Quality', desc: 'Guaranteed Satisfaction' }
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

      {/* ... (Rest of the About page code remains exactly the same as before) ... */}
      <div className="bg-white py-16 sm:py-24 lg:py-32">
        <div className="container-px">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <div className="relative animate-fade-up">
              <div className="absolute -inset-4 -z-10 rounded-3xl bg-blue/5 transform -rotate-3 transition-transform hover:rotate-0 duration-500"></div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl">
                <img src="/images/projects/team.jpg" alt="NETCOM Team" className="h-full w-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-navy text-white p-6 rounded-2xl shadow-xl hidden sm:block border border-white/10">
                <p className="text-5xl font-extrabold text-orange flex items-baseline"><CountUp end={17} duration={2000} /><span className="text-3xl ml-1">+</span></p>
                <p className="text-sm font-medium text-white/80 mt-1">Years of<br/>Excellence</p>
              </div>
            </div>
            <div className="animate-fade-up delay-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-1 w-12 bg-orange rounded-full"></div>
                <p className="text-sm font-bold uppercase tracking-widest text-blue">{t('about.introTitle') || 'Our Story'}</p>
              </div>
              <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl lg:text-5xl mb-6">Building the backbone of <span className="text-blue">Sri Lanka's digital future.</span></h2>
              <div className="relative">
                <Quote className="absolute -top-4 -left-4 h-12 w-12 text-navy/5" />
                <p className="relative z-10 text-base leading-relaxed text-muted mb-4 font-medium">{t('about.introText') || 'NETCOM is a leading IT solutions provider...'}</p>
              </div>
              <p className="text-sm leading-relaxed text-muted mb-8">With extensive expertise in CCTV surveillance systems, structured cabling, networking infrastructure, and IT integration, we help businesses safeguard their assets.</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-navy/10 pt-6">
                <div className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-blue shrink-0" /><span className="text-sm font-bold text-navy">Reliable Service</span></div>
                <div className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-blue shrink-0" /><span className="text-sm font-bold text-navy">Expert Team</span></div>
                <div className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-blue shrink-0" /><span className="text-sm font-bold text-navy">Quality Hardware</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MISSION & VISION */}
      <div className="relative bg-navy py-20 lg:py-28 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange/10 rounded-full blur-[120px]"></div>
        <div className="container-px relative z-10">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-12 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-blue/50 hover:bg-white/10 animate-fade-up">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-bl-full bg-blue/20 transition-transform duration-500 group-hover:scale-150"></div>
              <span className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-blue text-white shadow-lg shadow-blue/30 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110"><Target className="h-8 w-8" /></span>
              <h3 className="text-2xl font-bold text-white mb-4">{t('about.missionTitle') || 'Our Mission'}</h3>
              <p className="text-base leading-relaxed text-white/70">{t('about.missionText') || 'To provide complete and reliable IT solutions under one roof...'}</p>
            </div>
            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 sm:p-12 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-orange/50 hover:bg-white/10 animate-fade-up delay-200">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 h-24 w-24 rounded-bl-full bg-orange/20 transition-transform duration-500 group-hover:scale-150"></div>
              <span className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-orange text-white shadow-lg shadow-orange/30 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"><Eye className="h-8 w-8" /></span>
              <h3 className="text-2xl font-bold text-white mb-4">{t('about.visionTitle') || 'Our Vision'}</h3>
              <p className="text-base leading-relaxed text-white/70">{t('about.visionText') || 'To become a trusted IT solutions provider in Sri Lanka...'}</p>
            </div>
          </div>
        </div>
      </div>

           {/* CORE VALUES (Premium Glassmorphism Design) */}
      <div className="relative bg-navy py-16 sm:py-20 lg:py-24 overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="container-px relative z-10">
          <div className="mb-12 max-w-3xl mx-auto text-center animate-fade-up">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{t('about.valuesTitle') || 'Our Core Values'}</h2>
            <p className="mt-4 text-white/60">The principles that guide every project we deliver.</p>
          </div>
          
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ShieldCheck, key: 'integrity', title: 'Integrity', text: 'Transparency and honesty in every project.' },
              { icon: Sparkles, key: 'quality', title: 'Innovation', text: 'Leveraging the latest technologies for smarter solutions.' },
              { icon: HeartHandshake, key: 'reliability', title: 'Reliability', text: 'Ensuring dependable systems and uninterrupted operations.' },
              { icon: Users, key: 'care', title: 'Customer Focus', text: 'Delivering solutions that exceed expectations.' }
            ].map((val, i) => (
              <div 
                key={val.key} 
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:bg-white/10 hover:border-blue/30 hover:shadow-2xl hover:shadow-blue/10 animate-fade-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Top glowing line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue to-orange opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                
                {/* Oversized Watermarked Background Icon */}
                <val.icon className="absolute -bottom-6 -right-6 h-32 w-32 text-white/[0.03] transition-transform duration-700 group-hover:scale-110 group-hover:text-white/[0.05] pointer-events-none" />

                <div className="relative z-10">
                  <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue/20 text-blue transition-all duration-300 group-hover:bg-blue group-hover:text-white group-hover:scale-110 group-hover:rotate-6">
                    <val.icon className="h-6 w-6" />
                  </span>
                  <h3 className="text-lg font-bold text-white">{t(`about.values.${val.key}`) || val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60 group-hover:text-white/80 transition-colors">{t(`about.values.${val.key}Text`) || val.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* TIMELINE / MILESTONES */}
      <div className="bg-light py-16 sm:py-20 lg:py-24">
        <div className="container-px">
          <div className="mb-16 max-w-3xl mx-auto text-center animate-fade-up">
            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">{t('about.timelineTitle') || 'Key Milestones in Our Journey'}</h2>
            <p className="mt-4 text-base text-muted">From 2008 to 2025 — a journey of continuous growth and innovation.</p>
          </div>
          <div className="relative border-l-2 border-blue/20 ml-4 md:mx-auto md:w-3/4">
            {milestones.map((item, index) => (
              <div key={index} className={`group mb-10 ml-8 relative animate-fade-up delay-${(index % 4) * 100}`}>
                <span className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue ring-4 ring-light transition-transform duration-300 group-hover:scale-125"><span className="h-2 w-2 rounded-full bg-white animate-pulse"></span></span>
                <div className="transition-transform duration-300 group-hover:translate-x-2">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4"><span className="text-xl font-extrabold text-blue">{item.year}</span><h3 className="text-lg font-bold text-navy">{item.title}</h3></div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className="bg-navy py-16 sm:py-20 lg:py-24">
        <div className="container-px grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="animate-fade-up"><h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{t('about.diffTitle') || 'What Makes NETCOM Different'}</h2><p className="mt-4 text-lg text-white/70">{t('about.diffText') || 'We combine technical capability with practical, business-focused thinking.'}</p></div>
          <div className="grid gap-6 sm:grid-cols-2 animate-fade-up delay-200">
            {[
              { icon: Briefcase, title: 'Proven Track Record', desc: 'Delivering high-quality IT and security solutions.' },
              { icon: BadgeCheck, title: 'Certified Team', desc: 'Experienced and globally certified technical team.' },
              { icon: Network, title: 'Scalable Solutions', desc: 'Customized solutions that grow with your business.' },
              { icon: Shield, title: 'Commitment', desc: 'Dedicated to reliability, security, and customer satisfaction.' }
            ].map((item, i) => (
              <div key={i} className="group"><div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-orange/20 text-orange transition-all duration-300 group-hover:bg-orange group-hover:text-white group-hover:scale-110"><item.icon className="h-5 w-5" /></div><h3 className="text-base font-bold text-white">{item.title}</h3><p className="mt-1 text-sm text-white/60">{item.desc}</p></div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-white py-16 text-center border-t border-navy/10">
        <div className="container-px max-w-2xl mx-auto animate-fade-up">
          <h2 className="text-3xl font-bold text-navy">{t('about.ctaTitle') || "Let's Discuss Your Requirements"}</h2>
          <p className="mt-4 text-muted">{t('about.ctaText') || 'Contact our team to discuss a solution that fits your business.'}</p>
          <div className="mt-8 flex justify-center"><Button to="/contact" variant="orange" size="lg" className="shadow-lg shadow-orange/20 hover:scale-105 transition-transform">{t('common.getInTouch') || 'Contact Us'}</Button></div>
        </div>
      </div>
    </div>
  )
}