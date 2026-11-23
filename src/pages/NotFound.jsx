import { Link } from 'react-router-dom'
export default function NotFound() {
  return (
    <div className="container-px flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-orange">404</p>
      <h1 className="mt-3 text-4xl font-extrabold text-navy">Page not found</h1>
      <Link to="/" className="btn-primary mt-6">Back to Home</Link>
    </div>
  )
}