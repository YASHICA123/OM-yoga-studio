'use client'

import { useEffect, useState } from 'react'

export default function LoaderPage() {
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true)
      const redirectTimer = setTimeout(() => {
        window.location.href = '/'
      }, 600)
      return () => clearTimeout(redirectTimer)
    }, 2800)

    return () => clearTimeout(timer)
  }, [])

  return (
    <main className={`flex items-center justify-center min-h-screen bg-gradient-to-b from-[#5a7358] via-[#7a9678] to-[#8ba68d] overflow-hidden transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-100'}`}>
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Background glow effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Large soft glow */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/5 blur-3xl" />
          {/* Secondary glow */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-white/3 blur-2xl animate-pulse" style={{ animationDuration: '4s' }} />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 space-y-8">
          {/* Breathing Circle Animation */}
          <div className="flex justify-center">
            <div className="relative w-48 h-48 md:w-56 md:h-56">
              {/* Outermost subtle circle */}
              <div className="absolute inset-0 rounded-full border-2 border-white/10 animate-breathing" style={{ animationDuration: '4s' }} />
              
              {/* Outer breathing circle */}
              <div className="absolute inset-0 rounded-full border-3 border-white/40 animate-breathing" style={{ animationDuration: '4s' }} />
              
              {/* Middle breathing circle */}
              <div className="absolute inset-8 rounded-full border-2 border-white/60 animate-breathing" style={{ animationDuration: '4s', animationDelay: '0.2s' }} />
              
              {/* Inner glow circle */}
              <div className="absolute inset-12 rounded-full bg-gradient-to-br from-white/40 to-white/10 blur-xl" />
              
              {/* Center bright core */}
              <div className="absolute inset-16 rounded-full bg-gradient-to-br from-white/80 to-white/40 flex items-center justify-center shadow-2xl">
                <div className="absolute w-32 h-32 rounded-full bg-white/20 blur-lg" />
                <div className="w-12 h-12 rounded-full bg-white/60 backdrop-blur-md" />
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-white/90">
              Om Yoga And Meditation Centre
            </h1>
            
            {/* Breathing Text */}
            <div className="flex items-center justify-center gap-3">
              <span className="text-xl md:text-2xl text-white/70 font-medium animate-breathing-text" style={{ animationDuration: '4s' }}>
                Breathe In
              </span>
              <span className="text-white/50 text-3xl">—</span>
              <span className="text-xl md:text-2xl text-white/70 font-medium animate-breathing-text" style={{ animationDuration: '4s', animationDelay: '2s' }}>
                Breathe Out
              </span>
            </div>
            
            {/* Subtle loading text */}
            <p className="text-sm text-white/50 tracking-wider">Finding your center...</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes breathing-text {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        
        .animate-breathing-text {
          animation: breathing-text 4s ease-in-out infinite;
        }
      `}</style>
    </main>
  )
}
