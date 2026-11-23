import { Quote } from 'lucide-react'

export default function TestimonialCard({ item }) {
  return (
    <figure className="card flex h-full flex-col p-6">
      <Quote className="h-7 w-7 text-blue/20" />
      <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-navy/80">“{item.quote}”</blockquote>
      <figcaption className="mt-5 border-t border-navy/10 pt-4">
        <p className="text-sm font-bold text-navy">{item.name}</p>
        <p className="text-xs text-muted">{item.company}</p>
      </figcaption>
    </figure>
  )
}