import Link from 'next/link'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-0">
      {/* Premium Background with Depth */}
      <div className="absolute inset-0">
        {/* Main gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#5a7358] via-[#7a9678] to-[#8ba68d]" />
        
        {/* Radial glow behind model */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-r from-transparent via-white/15 to-transparent blur-3xl" />
        
        {/* Warm bottom tint */}
        <div className="absolute bottom-0 inset-x-0 h-64 bg-gradient-to-t from-[#9eb5a0]/40 to-transparent" />
      </div>

      {/* Large OM YOGA Text - Subtle Background Watermark */}
      <div className="absolute inset-0 flex items-center justify-between z-10 px-4 md:px-8 lg:px-16 -mt-24 md:-mt-32 opacity-20">
        <h1 className="text-[10rem] sm:text-[12rem] md:text-[14rem] lg:text-[16rem] xl:text-[20rem] font-black text-white leading-none tracking-[0.25em] animate-fade-in">
          OM
        </h1>
        <h1 className="text-[10rem] sm:text-[12rem] md:text-[14rem] lg:text-[16rem] xl:text-[20rem] font-black text-white leading-none tracking-[0.25em] animate-fade-in">
          YOGA
        </h1>
      </div>

      {/* Hero Content Block - Left Aligned */}
      <div className="absolute inset-0 flex items-center z-20 px-4 md:px-8 lg:px-16">
        <div className="w-full md:w-1/2 space-y-8 animate-fade-in">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight">
              Find Your Inner Balance
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-md">
              Experience holistic wellness through guided yoga and meditation sessions tailored to your journey.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="px-8 py-4 bg-white text-[#6B8869] rounded-full hover:bg-white/95 transition-all hover:shadow-lg font-semibold text-lg">
              Book Class
            </button>
            <button className="px-8 py-4 bg-white/20 backdrop-blur-sm border-2 border-white text-white rounded-full hover:bg-white/30 transition-all font-semibold text-lg">
              View Schedule
            </button>
          </div>
        </div>
      </div>

      {/* Person Image - In front of text with shadow and effects */}
      <div className="absolute inset-0 z-20 flex items-center justify-center px-4 -mt-20 md:-mt-24 pointer-events-none">
        <div className="relative w-full h-full flex items-center justify-center max-w-4xl xl:max-w-5xl">
          {/* Shadow under feet */}
          <div className="absolute bottom-16 md:bottom-24 w-3/4 h-20 bg-black/20 blur-3xl rounded-full" />
          
          {/* Ambient glow around model */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-96 h-96 bg-white/5 rounded-full blur-2xl" />
          </div>
          
          {/* Actual Image */}
          <img 
            src="/Screenshot_2026-03-02_230605-removebg-preview.png" 
            alt="Yoga pose" 
            className="w-full h-full object-contain max-w-6xl xl:max-w-7xl drop-shadow-2xl animate-float"
          />
          
          {/* Bottom blur fade */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#8ba68d]/60 to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <p className="text-white/70 text-sm font-medium tracking-wide">Scroll to explore</p>
          <svg className="w-5 h-5 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
