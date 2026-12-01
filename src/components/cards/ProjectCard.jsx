import { MapPin } from 'lucide-react'
import AnimatedImage from '../common/AnimatedImage'

export default function ProjectCard({ project }) {
  return (
    <article className="card overflow-hidden group">
     
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy/5">
        <AnimatedImage
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-60 pointer-events-none"></div>
       
        {/* Category Badge */}
        <span className="absolute left-3 top-3 rounded-full bg-orange px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
          {project.category}
        </span>
      </div>

      {/* Content Container */}
      <div className="p-5">
        <h3 className="text-base font-bold text-navy">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
        <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-navy/60">
          <MapPin className="h-3.5 w-3.5 text-blue" />
          {project.location}
        </p>
      </div>
     
    </article>
  )
}