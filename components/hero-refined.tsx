export default function HeroRefined() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Premium Spiritual Background with refined colors */}
      <div className="absolute inset-0">
        {/* Main gradient background - deeper spiritual colors */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#4a6347] via-[#6B8869] to-[#7a9678]" />
        
        {/* Subtle mandala-like radial layers with enhanced spirituality */}
        <div className="absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-white/6 blur-3xl" />
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-white/4 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 w-[500px] h-[500px] rounded-full bg-white/2 blur-3xl" />
        
        {/* Warm bottom glow - enhanced */}
        <div className="absolute bottom-0 inset-x-0 h-96 bg-gradient-to-t from-[#9eb5a0]/60 via-[#9eb5a0]/30 to-transparent" />
        
        {/* Faint mandala-inspired circular pattern */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-screen h-screen pointer-events-none opacity-5">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="white" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="30" fill="none" stroke="white" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="20" fill="none" stroke="white" strokeWidth="0.5" />
            <circle cx="50" cy="50" r="10" fill="none" stroke="white" strokeWidth="0.5" />
          </svg>
        </div>
      </div>

      {/* Decorative OM Elements - MUCH MORE SUBTLE (5-8% opacity with blur) */}
      <div className="absolute inset-0 z-10 flex items-center justify-between px-4 md:px-8 lg:px-16 -mt-40 opacity-[0.06] pointer-events-none">
        <h1 className="text-[10rem] sm:text-[12rem] md:text-[14rem] lg:text-[16rem] xl:text-[18rem] font-black text-white leading-none tracking-[0.25em] blur-sm">
          OM
        </h1>
        <h1 className="text-[10rem] sm:text-[12rem] md:text-[14rem] lg:text-[16rem] xl:text-[18rem] font-black text-white leading-none tracking-[0.25em] blur-sm">
          YOGA
        </h1>
      </div>

      {/* Main Container - Refined Layout */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content - Enhanced Typography & Trust */}
          <div className="space-y-12 animate-fade-in">
            {/* Trust Badge - Premium styling */}
            <div className="inline-flex items-center gap-3 bg-white/12 backdrop-blur-md border border-white/25 rounded-full px-5 py-3 shadow-lg hover:bg-white/16 transition-all duration-300">
              <span className="text-2xl">⭐</span>
              <span className="text-white/95 text-sm font-semibold tracking-wide">20+ Years of Expertise</span>
            </div>

            {/* Main Headline - Ultra Premium with improved hierarchy */}
            <div className="space-y-8">
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-tight tracking-tight">
                Transform Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/90 drop-shadow-lg">Mind & Body</span>
              </h1>
              
              <p className="text-base md:text-lg text-white/90 leading-relaxed max-w-xl font-light tracking-wide">
                Learn authentic yoga and holistic wellness from <span className="font-semibold text-white">Dr. Sandhya</span>—a QCI-certified yoga expert with Ayurvedic training. Whether you're seeking physical wellness, mental clarity, or spiritual growth, discover the power of traditional practices.
              </p>
            </div>

            {/* Enhanced Trust Indicators - Clearer & More Premium */}
            <div className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-6">
                {/* Trust Item 1 */}
                <div className="flex items-start gap-3 p-4 rounded-xl hover:bg-white/8 transition-all group backdrop-blur-sm">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-white/15 group-hover:bg-white/25 transition-all">
                      <span className="text-lg">⏱️</span>
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">20+ Years</p>
                    <p className="text-white/70 text-xs">Teaching Experience</p>
                  </div>
                </div>

                {/* Trust Item 2 */}
                <div className="flex items-start gap-3 p-4 rounded-xl hover:bg-white/8 transition-all group backdrop-blur-sm">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-white/15 group-hover:bg-white/25 transition-all">
                      <span className="text-lg">🎓</span>
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">QCI Certified</p>
                    <p className="text-white/70 text-xs">Yoga Expert</p>
                  </div>
                </div>

                {/* Trust Item 3 */}
                <div className="flex items-start gap-3 p-4 rounded-xl hover:bg-white/8 transition-all group backdrop-blur-sm">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-white/15 group-hover:bg-white/25 transition-all">
                      <span className="text-lg">🌐</span>
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">Online & Offline</p>
                    <p className="text-white/70 text-xs">Flexible Classes</p>
                  </div>
                </div>

                {/* Trust Item 4 */}
                <div className="flex items-start gap-3 p-4 rounded-xl hover:bg-white/8 transition-all group backdrop-blur-sm">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-white/15 group-hover:bg-white/25 transition-all">
                      <span className="text-lg">📍</span>
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">Kaithal</p>
                    <p className="text-white/70 text-xs">Haryana, India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium CTA Buttons - Enhanced styling */}
            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <button className="group relative px-8 py-4 bg-white text-[#6B8869] rounded-full hover:bg-white/95 transition-all duration-300 hover:shadow-2xl hover:scale-105 font-semibold text-base shadow-xl overflow-hidden">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Book Your Free Trial
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 transform translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              </button>
              <button className="px-8 py-4 bg-white/20 backdrop-blur-sm border-2 border-white/60 text-white rounded-full hover:bg-white/30 hover:border-white transition-all duration-300 font-semibold text-base hover:shadow-lg">
                Explore Our Classes
              </button>
            </div>

            {/* Social Proof - Refined */}
            <div className="pt-4 space-y-2">
              <p className="text-white/60 text-sm font-medium">Trusted by students worldwide</p>
              <div className="flex items-center gap-2 text-white/80 text-sm">
                <span className="text-lg">⭐⭐⭐⭐⭐</span>
                <span>4.9/5 (500+ reviews)</span>
              </div>
            </div>
          </div>

          {/* Right Side - Yoga Pose Image - LARGER & RIGHT-POSITIONED */}
          <div className="relative h-full flex items-center justify-end">
            <div className="relative w-full max-w-2xl">
              {/* Enhanced Spiritual Aura - Larger and more prominent */}
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <div className="w-[600px] h-[600px] rounded-full bg-gradient-to-r from-white/12 via-white/6 to-transparent blur-3xl animate-pulse-slow" />
              </div>

              {/* Golden Glow Rings - Premium appearance */}
              <div className="absolute inset-0 z-10 flex items-center justify-center">
                <div className="w-[480px] h-[480px] rounded-full border border-white/8 blur-sm animate-pulse-slow" style={{ animationDelay: '0.2s' }} />
                <div className="absolute w-[580px] h-[580px] rounded-full border border-white/5 blur-sm" />
              </div>

              {/* Soft Glow/Lighting beneath the image */}
              <div className="absolute -bottom-32 left-1/2 transform -translate-x-1/2 w-full h-96 bg-gradient-to-t from-[#9eb5a0]/70 via-[#9eb5a0]/40 to-transparent blur-3xl" />

              {/* Main Image - Larger size with refined shadow */}
              <img 
                src="/Screenshot_2026-03-02_230605-removebg-preview.png" 
                alt="Dr. Sandhya - Certified Yoga Expert in meditation pose" 
                className="relative w-full object-contain max-h-[700px] drop-shadow-2xl animate-float-gentle z-20"
              />

              {/* Subtle reflection/glow effect */}
              <div className="absolute inset-0 rounded-full opacity-0 hover:opacity-10 transition-opacity duration-300 z-15" style={{
                background: 'radial-gradient(ellipse at center, white, transparent)'
              }} />
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator - More prominent */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-30 animate-fade-in" style={{ animationDelay: '0.8s' }}>
        <div className="flex flex-col items-center gap-4 cursor-pointer group">
          <p className="text-white/60 text-xs font-semibold tracking-widest uppercase group-hover:text-white transition-colors duration-300">Scroll to explore</p>
          <div className="relative">
            <svg className="w-6 h-6 text-white/60 group-hover:text-white transition-colors duration-300 animate-bounce-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
