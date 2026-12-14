import { useState } from 'react'
import { useLang } from '../context/LanguageContext'
import ProjectCard from '../components/cards/ProjectCard'
import ScrollReveal from '../components/common/ScrollReveal' // 👈 Imported
import useSEO from '../hooks/useSEO' // 👈 Imported
import { projects, projectCategories } from '../data/projects'
import { CheckCircle2, MapPin, Briefcase, Calendar } from 'lucide-react'

export default function Projects() {
  const [active, setActive] = useState('all')
  const { t } = useLang()
  
  // 👈 Added useSEO
  useSEO({
    title: 'Our Projects | CCTV & Network Installations | NETCOM',
    description: 'View our portfolio of completed IT infrastructure, CCTV surveillance, and structured cabling projects across Sri Lanka.',
    path: '/projects'
  })
  
  if (!projects) return <div className="p-20 text-center text-red-500 font-bold">Error: Projects data not found.</div>
  const filtered = active === 'all' ? projects : projects.filter((p) => p.category === active)

return (
    <div className="w-full overflow-hidden">
      
      {/* 👇 ADDED CSS HERE 👇 */}
      <style>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-up { animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
        .delay-200 { animation-delay: 200ms; }
      `}</style>

      {/* HERO */}
      <div className="relative bg-navy text-white py-24 lg:py-32 overflow-hidden min-h-[300px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img src="/images/hero-bg.jpg" alt="Our Projects" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-transparent"></div>
        </div>
        
        <div className="container-px relative z-10 w-full">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="animate-fade-up">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-orange">Portfolio</p>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl max-w-3xl">Our Projects</h1>
              <p className="mt-6 max-w-2xl text-lg text-white/70">A selection of the work we deliver across Sri Lanka.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:ml-auto lg:max-w-md animate-fade-up delay-200">
              {[
                { Icon: Briefcase, label: '1000+', desc: 'Projects Completed' },
                { Icon: MapPin, label: '25', desc: 'Districts Covered' },
                { Icon: CheckCircle2, label: '100%', desc: 'Client Satisfaction' },
                { Icon: Calendar, label: '17+', desc: 'Years of Experience' }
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


      {/* MAIN CONTENT */}
      <div className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-px">

          <div className="mb-8 flex flex-wrap gap-2">
            <button onClick={() => setActive('all')} className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${active === 'all' ? 'bg-navy text-white' : 'bg-light text-navy/70 hover:bg-navy/10'}`}>All</button>
            {projectCategories.map((c) => (
              <button key={c} onClick={() => setActive(c)} className={`rounded-full px-4 py-2 text-sm font-medium capitalize transition-colors ${active === c ? 'bg-navy text-white' : 'bg-light text-navy/70 hover:bg-navy/10'}`}>{c}</button>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.length === 0 ? (
              <p className="col-span-full py-12 text-center text-muted">No projects found.</p>
            ) : (
              filtered.map((p, i) => (
                <ScrollReveal key={p.id} delay={(i % 3) * 100}>
                  <ProjectCard project={p} />
                </ScrollReveal>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}