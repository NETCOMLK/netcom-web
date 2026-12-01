import { useState } from 'react'

export default function AnimatedImage({ src, alt, className, ...props }) {
  const [isLoaded, setIsLoaded] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-light ${className}`}>
      
      {/* 1. The Skeleton Loading Animation (Shows while image loads) */}
      {!isLoaded && (
        <div className="absolute inset-0 z-10 animate-pulse bg-navy/5">
          {/* Optional: A subtle icon or logo in the center */}
          <div className="flex h-full items-center justify-center">
            <span className="h-8 w-8 rounded-full border-2 border-navy/10 border-t-blue animate-spin"></span>
          </div>
        </div>
      )}

      {/* 2. The Actual Image */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        className={`h-full w-full object-cover transition-all duration-700 ease-out ${
          isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
        }`}
        {...props}
      />
    </div>
  )
}