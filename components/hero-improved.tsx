export default function HeroImproved() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-0">
      {/* Premium Spiritual Background */}
      <div className="absolute inset-0">
        {/* Main gradient background - deeper spiritual colors */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#4a6347] via-[#6B8869] to-[#7a9678]" />
        
        {/* Subtle mandala-like radial layers */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/8 blur-3xl" />
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-white/3 blur-3xl" />
        
        {/* Warm bottom glow */}
        <div className="absolute bottom-0 inset-x-0 h-80 bg-gradient-to-t from-[#9eb5a0]/50 to-transparent" />
      </div>

      {/* Decorative OM Elements - Much More Subtle */}
      <div className="absolute inset-0 flex items-center justify-between z-10 px-4 md:px-8 lg:px-16 -mt-32 md:-mt-40 opacity-15 pointer-events-none">
        <h1 className="text-[8rem] sm:text-[10rem] md:text-[12rem] lg:text-[14rem] xl:text-[16rem] font-black text-white leading-none tracking-[0.25em]">
          OM
        </h1>
        <h1 className="text-[8rem] sm:text-[10rem] md:text-[12rem] lg:text-[14rem] xl:text-[16rem] font-black text-white leading-none tracking-[0.25em]">
          YOGA
        </h1>
      </div>

      {/* Hero Content Block - Enhanced */}
      <div className="absolute inset-0 flex items-center z-20 px-4 md:px-8 lg:px-16">
        <div className="w-full md:w-1/2 space-y-10 animate-fade-in">
          {/* Credentials Badge */}
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-4 py-2">
            <span className="text-lg">⭐</span>
            <span className="text-white/90 text-sm font-semibold">Guided by a 20+ Year Veteran</span>
          </div>

          {/* Main Headline - Premium & Authoritative */}
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif font-bold text-white leading-tight">
              Transform Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/80">Mind & Body</span>
            </h1>
            <p className="text-lg md:text-xl text-white/85 leading-relaxed max-w-2xl font-light">
              Learn authentic yoga and holistic wellness from Dr. Sandhya—a QCI-certified yoga expert with Ayurvedic training. Whether you're seeking physical wellness, mental clarity, or spiritual growth, discover the power of traditional practices in a supportive, premium environment.
            </p>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap gap-4 text-sm text-white/80">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>Online & Offline Classes</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>Personal Guidance</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span>All Experience Levels</span>
            </div>
          </div>

          {/* Premium CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <button className="group px-8 py-4 bg-white text-[#6B8869] rounded-full hover:bg-white/95 transition-all hover:shadow-2xl hover:scale-105 font-semibold text-lg shadow-xl relative overflow-hidden">
              <span className="relative z-10">Book Your Free Trial Class</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
            </button>
            <button className="px-8 py-4 bg-white/20 backdrop-blur-sm border-2 border-white text-white rounded-full hover:bg-white/30 transition-all font-semibold text-lg hover:shadow-lg">
              Explore Classes
            </button>
          </div>

          {/* Additional Trust Element */}
          <p className="text-white/70 text-sm pt-4">
            ✓ 500+ satisfied students | ✓ 4.9★ average rating | ✓ Kaithal, Haryana based
          </p>
        </div>
      </div>

      {/* Person Image - Enhanced with spiritual glow */}
      <div className="absolute inset-0 z-20 flex items-center justify-center px-4 -mt-20 md:-mt-24 pointer-events-none">
        <div className="relative w-full h-full flex items-center justify-center max-w-5xl">
          {/* Spiritual aura effect */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[500px] h-[500px] rounded-full bg-gradient-to-r from-white/10 via-white/5 to-transparent blur-3xl animate-pulse" />
          </div>
          
          {/* Golden ratio-inspired glow rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[420px] h-[420px] rounded-full border border-white/5 blur-sm" />
            <div className="absolute w-[520px] h-[520px] rounded-full border border-white/3" />
          </div>
          
          {/* Shadow beneath feet */}
          <div className="absolute bottom-20 md:bottom-32 w-3/4 h-24 bg-black/25 blur-3xl rounded-full" />
          
          {/* Main Image */}
          <img 
            src="/Screenshot_2026-03-02_230605-removebg-preview.png" 
            alt="Dr. Sandhya in yoga pose" 
            className="w-full h-full object-contain max-w-6xl xl:max-w-7xl drop-shadow-2xl animate-float"
          />
          
          {/* Bottom fade with spiritual gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#7a9678]/80 via-[#7a9678]/40 to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30">
        <div className="flex flex-col items-center gap-3 cursor-pointer group">
          <p className="text-white/60 text-sm font-medium tracking-widest uppercase group-hover:text-white transition-colors">Scroll to discover</p>
          <div className="relative">
            <svg className="w-6 h-6 text-white/60 group-hover:text-white transition-colors animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
