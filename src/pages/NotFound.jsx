import { Link } from 'react-router-dom'
import { Home, ArrowLeft, MessageCircle } from 'lucide-react'
import Button from '../components/common/Button'
import useSEO from '../hooks/useSEO'

export default function NotFound() {
  return (
    <div className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden bg-navy px-4 py-24 text-center">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue/10 blur-[100px] pointer-events-none"></div>

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Huge 404 Text with Gradient */}
        <h1 className="text-[120px] font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 sm:text-[180px]">
          404
        </h1>
        
        <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
          Page Not Found
        </h2>
        
        <p className="mt-6 text-lg leading-relaxed text-white/60">
          Oops! The page you are looking for doesn't exist or has been moved. Let's get you back on track.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button to="/" variant="primary" size="lg" className="w-full sm:w-auto shadow-lg shadow-blue/20">
            <Home className="h-5 w-5" /> Back to Home
          </Button>
          <Button to="/contact" variant="outline" size="lg" className="w-full sm:w-auto border-white/20 text-black hover:bg-white hover:text-navy">
            Contact Support
          </Button>
        </div>

        <div className="mt-12">
          <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-orange hover:text-orange-dark transition-colors">
            <ArrowLeft className="h-4 w-4" /> Or explore our services
          </Link>
        </div>
      </div>
    </div>
  )
}