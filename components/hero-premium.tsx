export default function HeroPremium() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-24">
      {/* Premium Spiritual Background - More Subtle & Elegant */}
      <div className="absolute inset-0">
        {/* Main gradient background - refined peaceful greens */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#4d6b56] via-[#6B8869] to-[#7a9678]" />
        
        {/* Soft radial gradients - more subtle and spiritual */}
        <div className="absolute top-1/2 right-0 w-[700px] h-[900px] rounded-full bg-gradient-radial from-white/4 to-transparent blur-3xl opacity-60" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-t from-white/3 via-transparent to-transparent blur-3xl" />
        <div className="absolute top-1/3 left-0 w-[500px] h-[500px] rounded-full bg-white/2 blur-3xl" />
        
        {/* Warm grounding glow at bottom */}
        <div className="absolute bottom-0 inset-x-0 h-[400px] bg-gradient-to-t from-[#9eb5a0]/50 via-[#9eb5a0]/20 to-transparent" />
        
        {/* Subtle mandala pattern - deeply spiritual with low opacity */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[150vw] pointer-events-none opacity-[0.03] animate-float-slow">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="white" strokeWidth="0.3" />
            <circle cx="50" cy="50" r="35" fill="none" stroke="white" strokeWidth="0.3" />
            <circle cx="50" cy="50" r="25" fill="none" stroke="white" strokeWidth="0.3" />
            <circle cx="50" cy="50" r="15" fill="none" stroke="white" strokeWidth="0.3" />
            {/* Petal-like lines radiating out */}
            <line x1="50" y1="10" x2="50" y2="5" stroke="white" strokeWidth="0.2" />
            <line x1="50" y1="90" x2="50" y2="95" stroke="white" strokeWidth="0.2" />
            <line x1="10" y1="50" x2="5" y2="50" stroke="white" strokeWidth="0.2" />
            <line x1="90" y1="50" x2="95" y2="50" stroke="white" strokeWidth="0.2" />
          </svg>
        </div>
      </div>

      {/* Decorative OM YOGA - Ultra Subtle & Calming */}
      <div className="absolute inset-0 z-10 flex items-center justify-between px-4 md:px-8 lg:px-16 -mt-48 opacity-[0.04] pointer-events-none">
        <h1 className="text-[12rem] sm:text-[14rem] md:text-[16rem] lg:text-[18rem] xl:text-[20rem] font-black text-white leading-none tracking-[0.3em] blur-xs">
          OM
        </h1>
        <h1 className="text-[12rem] sm:text-[14rem] md:text-[16rem] lg:text-[18rem] xl:text-[20rem] font-black text-white leading-none tracking-[0.3em] blur-xs">
          YOGA
        </h1>
      </div>

      {/* Main Content Container */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center min-h-[calc(100vh-120px)]">
          {/* LEFT CONTENT - Enhanced Typography */}
          <div className="space-y-10 animate-fade-in-up">
            {/* Premium Trust Badge - Enhanced Glow & Shadow */}
            <div className="inline-flex items-center gap-3 bg-white/14 backdrop-blur-lg border border-white/30 rounded-full px-6 py-3 shadow-lg hover:shadow-2xl hover:bg-white/18 transition-all duration-300 group">
              <span className="text-2xl group-hover:scale-110 transition-transform">⭐</span>
              <span className="text-white/95 text-sm font-semibold tracking-wide">20+ Years of Expertise</span>
              {/* Subtle glow effect */}
              <div className="absolute -inset-2 bg-white/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            </div>

            {/* Main Headline - Premium Typography with Improved Breathing */}
            <div className="space-y-6">
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl font-serif font-bold text-white leading-[1.15] tracking-tight">
                Transform <br className="hidden sm:block" />Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/95 to-white/85 drop-shadow-lg">Mind & Body</span>
              </h1>
              
              {/* Refined Description - Shorter & More Impactful */}
              <p className="text-base md:text-lg text-white/85 leading-relaxed max-w-lg font-light tracking-wide space-y-3">
                <span className="block">Learn authentic yoga from <span className="font-semibold text-white">Dr. Sandhya Arya</span>—a QCI-certified yoga expert with Ayurvedic training and 20+ years of experience.</span>
                <span className="block text-white/75">Master traditional practices for physical wellness, mental clarity, and spiritual growth in a supportive, premium environment.</span>
              </p>
            </div>

            {/* Enhanced Trust Indicators Grid */}
            <div className="pt-6 space-y-5">
              <p className="text-white/60 text-xs uppercase font-semibold tracking-widest">Why Choose Dr. Sandhya</p>
              <div className="grid grid-cols-2 gap-5">
                {/* Trust Item 1 */}
                <div className="group p-4 rounded-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm border border-white/5 hover:border-white/15">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/12 group-hover:bg-white/20 transition-all flex items-center justify-center">
                      <span className="text-xl">🎓</span>
                    </div>
                    <div>
                      <p className="font-semibold text-white text-sm leading-tight">20+ Years</p>
                      <p className="text-white/70 text-xs mt-0.5">Teaching Yoga</p>
                    </div>
                  </div>
                </div>

                {/* Trust Item 2 */}
                <div className="group p-4 rounded-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm border border-white/5 hover:border-white/15">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/12 group-hover:bg-white/20 transition-all flex items-center justify-center">
                      <span className="text-xl">✓</span>
                    </div>
                    <div>
                      <p className="font-semibold text-white text-sm leading-tight">QCI Certified</p>
                      <p className="text-white/70 text-xs mt-0.5">Yoga Expert</p>
                    </div>
                  </div>
                </div>

                {/* Trust Item 3 */}
                <div className="group p-4 rounded-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm border border-white/5 hover:border-white/15">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/12 group-hover:bg-white/20 transition-all flex items-center justify-center">
                      <span className="text-xl">📚</span>
                    </div>
                    <div>
                      <p className="font-semibold text-white text-sm leading-tight">Ayurvedic</p>
                      <p className="text-white/70 text-xs mt-0.5">Trained Expert</p>
                    </div>
                  </div>
                </div>

                {/* Trust Item 4 */}
                <div className="group p-4 rounded-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm border border-white/5 hover:border-white/15">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/12 group-hover:bg-white/20 transition-all flex items-center justify-center">
                      <span className="text-xl">🌐</span>
                    </div>
                    <div>
                      <p className="font-semibold text-white text-sm leading-tight">Online & Offline</p>
                      <p className="text-white/70 text-xs mt-0.5">Classes Available</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Premium CTA Buttons - Enhanced Contrast & Animation */}
            <div className="flex flex-col sm:flex-row gap-5 pt-8">
              <button className="group relative px-8 py-4 bg-white text-[#5a7358] rounded-full hover:bg-white shadow-xl hover:shadow-2xl active:scale-95 transition-all duration-300 font-semibold text-base overflow-hidden">
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Book Your Free Trial
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </button>
              <button className="px-8 py-4 bg-white/18 backdrop-blur-lg border-2 border-white/40 text-white rounded-full hover:bg-white/25 hover:border-white/60 active:scale-95 transition-all duration-300 font-semibold text-base">
                Explore Classes
              </button>
            </div>

            {/* Social Proof - Refined */}
            <div className="pt-6 space-y-3">
              <p className="text-white/60 text-sm font-medium">Trusted by 500+ students worldwide</p>
              <div className="inline-flex items-center gap-3 text-white/85 text-sm">
                <span className="text-lg">⭐⭐⭐⭐⭐</span>
                <span className="font-medium">4.9/5 Average Rating</span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - Yoga Instructor Image - LARGER & BETTER POSITIONED */}
          <div className="relative h-full flex items-center justify-center lg:justify-end order-first lg:order-last -mt-8 md:-mt-12 lg:mt-0">
            <div className="relative w-full max-w-2xl">
              {/* Radial gradient focus behind instructor - creates depth */}
              <div className="absolute -inset-20 z-0">
                <div className="absolute inset-0 bg-gradient-radial from-white/8 via-white/3 to-transparent rounded-full blur-3xl scale-150" />
              </div>

              {/* Soft halo light - Premium glow effect */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-gradient-to-r from-white/12 via-white/6 to-transparent blur-3xl animate-pulse-very-slow z-10" />

              {/* Golden rings - Spiritual aesthetic */}
              <div className="absolute inset-0 z-10 flex items-center justify-center">
                <div className="w-[420px] h-[420px] rounded-full border border-white/8 blur-sm animate-float-halo" />
                <div className="absolute w-[520px] h-[520px] rounded-full border border-white/4 blur-md animate-pulse-very-slow" style={{ animationDelay: '0.3s' }} />
              </div>

              {/* Grounding glow beneath image */}
              <div className="absolute -bottom-24 left-1/2 transform -translate-x-1/2 w-[110%] h-48 bg-gradient-to-t from-[#9eb5a0]/40 via-[#9eb5a0]/15 to-transparent blur-2xl" />

              {/* Main Image - 20% Larger, Better Positioned */}
              <img 
                src="/Screenshot_2026-03-02_230605-removebg-preview.png" 
                alt="Dr. Sandhya - Certified Yoga Expert in meditation pose" 
                className="relative w-full object-contain max-h-[820px] drop-shadow-2xl animate-float-gentle z-20 mx-auto"
              />

              {/* Subtle inner light reflection */}
              <div className="absolute inset-0 rounded-full opacity-0 hover:opacity-8 transition-opacity duration-500 z-15" style={{
                background: 'radial-gradient(ellipse at 35% 35%, white, transparent 50%)'
              }} />
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-30 animate-fade-in-up" style={{ animationDelay: '1s' }}>
        <div className="flex flex-col items-center gap-4 cursor-pointer group">
          <p className="text-white/60 text-xs font-semibold tracking-widest uppercase group-hover:text-white/80 transition-colors duration-300">
            Scroll to discover
          </p>
          <div className="relative h-6">
            <svg className="w-6 h-6 text-white/60 group-hover:text-white/80 transition-colors duration-300 animate-gentle-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
