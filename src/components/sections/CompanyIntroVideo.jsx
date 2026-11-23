import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'


const SCENES = [
  {
    duration: 3500,
    render: () => (
      <div className="text-center space-y-4 px-4">
        <h2 className="text-3xl md:text-5xl font-extrabold text-white">
          Every business runs on <span className="text-orange">technology.</span>
        </h2>
        <div className="h-1 w-24 bg-orange mx-auto rounded-full" />
      </div>
    )
  },
  {
    duration: 4000,
    render: () => (
      <div className="text-center space-y-6 max-w-2xl px-4">
        <h2 className="text-xl md:text-3xl font-bold text-white leading-tight">
          But managing different vendors for every system is <span className="text-orange">slow, costly, and frustrating.</span>
        </h2>
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {['CCTV Vendor', 'Network Vendor', 'Fire Alarm Vendor', 'Sound Vendor'].map((vendor, i) => (
            <span key={i} className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-white/20 text-white/50 line-through text-xs sm:text-sm">
              {vendor}
            </span>
          ))}
        </div>
      </div>
    )
  },
  {
    duration: 3500,
    render: () => (
      <div className="text-center space-y-4 px-4">
        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight">
          NET<span className="text-orange">COM</span>
        </h1>
        <p className="text-lg md:text-2xl text-blue-100 font-medium">
          Your single partner for complete technology infrastructure.
        </p>
      </div>
    )
  },
  {
    duration: 4500,
    render: () => (
      <div className="text-center space-y-6 max-w-3xl w-full px-4">
        <h2 className="text-xl md:text-3xl font-bold text-white">Connect and secure your business</h2>
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {['IT Consultancy', 'Network Solutions', 'CCTV Solutions', 'Fire Security', 'Attendance & Access'].map((service, i) => (
            <span key={i} className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/10 border border-white/10 text-white text-xs sm:text-sm font-medium backdrop-blur-sm">
              {service}
            </span>
          ))}
        </div>
      </div>
    )
  },
  {
    duration: 4000,
    render: () => (
      <div className="text-center space-y-4 px-4">
        <h2 className="text-2xl md:text-4xl font-bold text-white">
          When something goes wrong, we <span className="text-orange">fix it fast.</span>
        </h2>
        <p className="text-blue-200">Designed. Installed. Supported. By one accountable team.</p>
      </div>
    )
  },
  {
    duration: 4000,
    render: () => (
      <div className="text-center space-y-6 px-4">
        <h1 className="text-3xl md:text-5xl font-black text-white">
          Let's build your technology, <span className="text-orange">the right way.</span>
        </h1>
        <Link to="/contact" className="inline-block bg-orange text-white px-8 py-3 rounded-lg font-bold hover:bg-orange-dark transition-colors shadow-lg shadow-orange/20">
          Get a Free Consultation
        </Link>
      </div>
    )
  }
]

export default function CompanyIntroVideo() {
  const [currentScene, setCurrentScene] = useState(0)
  const [fade, setFade] = useState(true)

  useEffect(() => {
    // 1. Start fade out 300ms before the scene ends
    const fadeOutTimer = setTimeout(() => {
      setFade(false)
    }, SCENES[currentScene].duration - 300)

    // 2. Change the scene when the fade out is complete
    const sceneTimer = setTimeout(() => {
      setCurrentScene((prev) => (prev + 1) % SCENES.length) // % length makes it loop infinitely
      setFade(true)
    }, SCENES[currentScene].duration)

    return () => {
      clearTimeout(fadeOutTimer)
      clearTimeout(sceneTimer)
    }
  }, [currentScene])

  return (
    <div className="relative w-full bg-navy overflow-hidden border-y border-white/10">
      {/* Background Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(22,75,255,0.15),transparent_70%)]" />

      {/* Main Screen area */}
      <div className="relative z-10 h-[350px] md:h-[450px] flex items-center justify-center overflow-hidden">
        
        {/* The animation wrapper */}
        <div 
          className={`transition-all duration-500 ease-in-out transform ${
            fade ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-95'
          }`}
        >
          {/* Render current scene */}
          {SCENES[currentScene].render()}
        </div>

      </div>

      {/* Progress Bars at the bottom */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {SCENES.map((_, i) => (
          <div 
            key={i} 
            className={`h-1.5 rounded-full transition-all duration-300 ${i === currentScene ? 'w-8 bg-orange' : 'w-2 bg-white/20'}`}
          />
        ))}
      </div>
    </div>
  )
}