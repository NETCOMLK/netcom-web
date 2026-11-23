import { ArrowUpRight } from 'lucide-react'

export default function PartnerCard({ partner }) {
  return (
    <div className="group relative flex h-full flex-col items-center overflow-hidden rounded-2xl border border-navy/10 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue/30 hover:shadow-xl">
      
      {/* Subtle top accent line that appears on hover */}
      <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-blue to-orange opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>

      {/* Logo Container - Larger, no visible box */}
      <div className="mb-6 flex h-24 w-full items-center justify-center">
        {partner.image ? (
          <img 
            src={partner.image} 
            alt={`${partner.name} logo`} 
            className="max-h-16 max-w-[85%] object-contain transition-transform duration-500 group-hover:scale-110"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.innerHTML = `<span class="text-4xl font-extrabold text-navy/20">${partner.name.charAt(0)}</span>`;
            }}
          />
        ) : (
          <span className="text-4xl font-extrabold text-navy/20">{partner.name.charAt(0)}</span>
        )}
      </div>

      {/* Partner Details */}
      <h3 className="text-lg font-bold text-navy group-hover:text-blue transition-colors duration-300">
        {partner.name}
      </h3>
      
      <p className="mt-2 text-[11px] font-bold uppercase tracking-widest text-orange">
        {partner.category}
      </p>
      
      <p className="mt-4 flex-1 text-center text-sm leading-relaxed text-muted">
        {partner.description}
      </p>

      {/* Refined Button/Link */}
      <a
        href={partner.website.startsWith('http') ? partner.website : `https://${partner.website}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-lg bg-light px-6 py-2.5 text-xs font-bold text-navy transition-all duration-300 group-hover:bg-blue group-hover:text-white"
      >
        Visit Website
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
      
    </div>
  )
}