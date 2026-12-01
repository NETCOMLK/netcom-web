import { Quote, Star, BadgeCheck } from 'lucide-react'

// Official Google "G" Logo SVG
const GoogleIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" {...props}>
    <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
    <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
    <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
    <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
  </svg>
)

export default function TestimonialCard({ item }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-navy/10 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue/10 hover:border-blue/30">
      
      {/* Decorative Watermark Quote */}
      <Quote className="absolute -top-4 -right-4 h-32 w-32 text-navy/[0.03] transition-transform duration-500 group-hover:scale-110 group-hover:text-blue/[0.05] pointer-events-none" />

      {/* Top Row: Stars & Badge/Logo */}
      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} className="h-4 w-4 fill-orange text-orange" />
          ))}
        </div>
        
        {/* If it's the featured company review, show a badge. Otherwise, show Google logo */}
        {item.isFeatured ? (
          <span className="flex items-center gap-1 rounded-full bg-orange/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-orange">
            <BadgeCheck className="h-3 w-3" /> Client Review
          </span>
        ) : (
          <GoogleIcon className="h-5 w-5" />
        )}
      </div>

      {/* The Quote Text */}
      <blockquote className="relative z-10 text-sm leading-relaxed text-navy/80 italic min-h-[60px]">
        "{item.quote}"
      </blockquote>

      {/* Author Info */}
      <div className="mt-6 flex items-center gap-4 relative z-10 border-t border-navy/5 pt-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue to-blue-dark text-sm font-bold text-white shadow-md">
          {item.name.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-bold text-navy">{item.name}</p>
          <p className="text-xs font-medium text-muted mt-0.5">{item.company}</p>
        </div>
      </div>

    </div>
  )
}