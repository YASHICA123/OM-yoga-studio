'use client'

export default function HeroEnhanced() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-24 pb-10 md:pb-12">
      {/* Premium Spiritual Background - Refined for Balance */}
      <div className="absolute inset-0">
        {/* Main gradient background - peaceful wellness colors */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#3f5640] via-[#5d7f69] to-[#7a9d82]" />
        
        {/* Subtle radial layers - much softer for spirituality */}
        <div className="absolute top-1/3 left-1/4 w-[800px] h-[800px] rounded-full bg-white/4 blur-3xl animate-float-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] rounded-full bg-white/3 blur-3xl" />
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] rounded-full bg-white/2 blur-3xl" />
        
        {/* Warm grounding glow at bottom */}
        <div className="absolute bottom-0 inset-x-0 h-96 bg-gradient-to-t from-[#8fa088]/50 via-[#9eb5a0]/25 to-transparent" />
        
        {/* Ultra-subtle mandala pattern - barely visible */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
            <circle cx="50" cy="50" r="45" fill="none" stroke="white" strokeWidth="0.3" opacity="0.5" />
            <circle cx="50" cy="50" r="35" fill="none" stroke="white" strokeWidth="0.3" opacity="0.6" />
            <circle cx="50" cy="50" r="25" fill="none" stroke="white" strokeWidth="0.3" opacity="0.7" />
            <circle cx="50" cy="50" r="15" fill="none" stroke="white" strokeWidth="0.3" opacity="0.8" />
          </svg>
        </div>
      </div>

      {/* Large OM YOGA Background Text - Ultra Subtle Watermark */}
      <div className="absolute inset-0 z-10 hidden md:flex items-center justify-between px-4 md:px-8 lg:px-16 -mt-44 opacity-[0.04] pointer-events-none">
        <h1 className="text-[12rem] sm:text-[14rem] md:text-[16rem] lg:text-[18rem] xl:text-[20rem] font-black text-white leading-none tracking-[0.3em] blur-sm">
          OM
        </h1>
        <h1 className="text-[12rem] sm:text-[14rem] md:text-[16rem] lg:text-[18rem] xl:text-[20rem] font-black text-white leading-none tracking-[0.3em] blur-sm">
          YOGA
        </h1>
      </div>

      {/* Main Content Container */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
        <div className="relative lg:grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-6 items-center min-h-[520px] md:min-h-[600px]">
          
          {/* LEFT SIDE - Content */}
          <div className="space-y-4 animate-fade-in relative z-10">
            
            {/* IMPROVEMENT 5: Premium Trust Badge with Glow */}
            <div className="inline-flex items-center gap-2 md:gap-3 bg-white/14 backdrop-blur-md border border-white/30 rounded-full px-4 md:px-6 py-2.5 md:py-3.5 shadow-lg hover:shadow-2xl hover:bg-white/18 transition-all duration-300 cursor-default group">
              <span className="text-xl md:text-2xl animate-pulse-slow">⭐</span>
              <span className="text-white/95 text-xs sm:text-sm font-semibold tracking-wide">20+ Years of Expertise</span>
              <div className="absolute inset-0 rounded-full bg-white/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
            </div>

            {/* IMPROVEMENT 3: Typography with Better Spacing */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-serif font-bold text-white leading-[1.1] tracking-tight">
                Transform <br/>
                Your <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/95 to-white/85 drop-shadow-xl">Mind & Body</span>
              </h1>
              
              {/* IMPROVEMENT 4: Shortened, Refined Description */}
              <p className="text-white/85 text-sm sm:text-base md:text-lg leading-relaxed max-w-lg font-light">
                Learn authentic yoga with <span className="font-semibold text-white">Dr. Sandhya</span>, a QCI-certified expert with 20+ years of experience in yoga, meditation, and Ayurvedic wellness.
              </p>
              <p className="text-white/70 text-sm font-light flex items-center gap-2">
                📍 Kaithal, Haryana • Online & Offline Classes
              </p>
            </div>

            {/* Enhanced Trust Indicators Section */}
            <div className="space-y-5 pt-2 w-full">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 w-full">
                {/* Trust Badge 1 */}
                <div className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg hover:bg-white/10 transition-all duration-300 group w-full">
                  <div className="flex-shrink-0 mt-0.5">
                    <div className="flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-lg bg-white/12 group-hover:bg-white/20 transition-all duration-300 group-hover:scale-110">
                      <span className="text-base sm:text-lg">⏱️</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-white text-sm leading-tight">20+ Years</p>
                    <p className="text-white/65 text-xs mt-0.5">Experience</p>
                  </div>
                </div>

                {/* Trust Badge 2 */}
                <div className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg hover:bg-white/10 transition-all duration-300 group w-full">
                  <div className="flex-shrink-0 mt-0.5">
                    <div className="flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-lg bg-white/12 group-hover:bg-white/20 transition-all duration-300 group-hover:scale-110">
                      <span className="text-base sm:text-lg">🎓</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-white text-sm leading-tight">QCI Certified</p>
                    <p className="text-white/65 text-xs mt-0.5">Yoga Expert</p>
                  </div>
                </div>

                {/* Trust Badge 3 */}
                <div className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg hover:bg-white/10 transition-all duration-300 group w-full">
                  <div className="flex-shrink-0 mt-0.5">
                    <div className="flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-lg bg-white/12 group-hover:bg-white/20 transition-all duration-300 group-hover:scale-110">
                      <span className="text-base sm:text-lg">🌐</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-white text-sm leading-tight">Online & <br/>Offline</p>
                    <p className="text-white/65 text-xs mt-0.5">Flexible</p>
                  </div>
                </div>

                {/* Trust Badge 4 */}
                <div className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg hover:bg-white/10 transition-all duration-300 group w-full">
                  <div className="flex-shrink-0 mt-0.5">
                    <div className="flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-lg bg-white/12 group-hover:bg-white/20 transition-all duration-300 group-hover:scale-110">
                      <span className="text-base sm:text-lg">📍</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-white text-sm leading-tight">Kaithal,</p>
                    <p className="text-white/65 text-xs mt-0.5">Haryana</p>
                  </div>
                </div>
              </div>
            </div>

            {/* IMPROVEMENT 6 & 7: Enhanced CTA Buttons with Better Spacing */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 pt-6 md:pt-8">
              <button className="group relative px-8 py-4 bg-white text-[#5d7f69] rounded-full font-semibold text-base transition-all duration-300 hover:shadow-2xl hover:scale-105 shadow-lg overflow-hidden flex items-center justify-center gap-2 w-full sm:w-auto">
                <span className="relative z-10">Call to Us</span>
                <svg className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/40 to-white/0 transform translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              </button>
              
              <button onClick={() => window.location.href = 'https://www.youtube.com/@omyogaandmeditationcenter/videos'} className="px-8 py-4 bg-white/18 backdrop-blur-sm border-2 border-white/60 text-white rounded-full font-semibold text-base transition-all duration-300 hover:bg-white/25 hover:border-white/80 hover:shadow-lg flex items-center justify-center gap-2 w-full sm:w-auto">
                <span>Watch Our Videos</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.615 3.595c-2.32-1.495-5.405-1.495-7.725-1.495H12.105C9.785 2.1 6.7 2.1 4.38 3.595 2.06 5.09 2 8.45 2 11.13v1.74c0 2.68.06 6.04 2.38 7.535 2.32 1.495 5.405 1.495 7.725 1.495h-.51c2.32 0 5.405 0 7.725-1.495 2.32-1.495 2.38-4.855 2.38-7.535v-1.74c0-2.68-.06-6.04-2.38-7.535zM9.5 15.5v-7l6 3.5-6 3.5z" />
                </svg>
              </button>
            </div>

            {/* Social Proof */}
            <div className="pt-6 space-y-3">
              <p className="text-white/70 text-sm font-medium">Join 500+ Happy Students</p>
              <div className="flex items-center gap-2 text-white/80 text-sm">
                <span className="text-lg">⭐⭐⭐⭐⭐</span>
                <span className="font-medium">4.9/5 Rating</span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE - Image with Enhanced Glow */}
          <div className="absolute lg:relative inset-0 lg:inset-auto h-full lg:h-auto flex items-center justify-end -z-10 lg:z-0 lg:opacity-100 opacity-30">
            <div className="relative w-full h-[360px] sm:h-[500px] lg:h-[700px] flex items-center justify-center">
              
              {/* IMPROVEMENT 7: Enhanced Soft Glow/Halo Behind Image */}
              <div className="absolute inset-0 flex items-center justify-center z-0">
                {/* Primary Halo - Large soft glow */}
                <div className="absolute w-[300px] h-[300px] sm:w-[520px] sm:h-[520px] lg:w-[650px] lg:h-[650px] rounded-full bg-gradient-to-br from-white/18 via-white/8 to-transparent blur-3xl animate-pulse-slow" />
                
                {/* Secondary Glow */}
                <div className="absolute w-[260px] h-[260px] sm:w-[450px] sm:h-[450px] lg:w-[550px] lg:h-[550px] rounded-full bg-gradient-to-t from-white/12 via-white/4 to-transparent blur-3xl animate-pulse-slow" style={{ animationDelay: '0.3s' }} />
                
                {/* Accent Glow */}
                <div className="absolute -bottom-16 sm:-bottom-24 w-[240px] h-[240px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px] rounded-full bg-gradient-to-t from-white/8 to-transparent blur-3xl" />
              </div>

              {/* Soft halo rings around image */}
              <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                <div className="w-[260px] h-[260px] sm:w-[420px] sm:h-[420px] lg:w-[480px] lg:h-[480px] rounded-full border border-white/6 blur-sm" />
                <div className="absolute w-[320px] h-[320px] sm:w-[500px] sm:h-[500px] lg:w-[580px] lg:h-[580px] rounded-full border border-white/4" />
              </div>

              {/* Radial glow behind pose for visual focus */}
              <div className="absolute inset-0 z-5 flex items-center justify-center pointer-events-none" style={{
                background: 'radial-gradient(circle at 70% 45%, rgba(255,255,255,0.18), transparent 60%)'
              }} />

              {/* Grounding light beneath feet */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1 w-4/5 h-100 bg-gradient-to-t from-[#8fa088]/60 via-[#9eb5a0]/30 to-transparent blur-3xl -z-10" />

              {/* IMPROVEMENT 1: Larger Image (15-20% increase), centered vertically and right-positioned */}
              <img 
                src="/Screenshot_2026-03-02_230605-removebg-preview.png" 
                alt="Dr. Sandhya in peaceful yoga meditation pose" 
                className="relative w-full h-full object-contain drop-shadow-2xl animate-float-gentle z-20 -mt-12 sm:-mt-24 lg:-mt-96"
              />

              {/* Subtle inner glow effect on hover */}
              <div className="absolute inset-0 rounded-full opacity-0 hover:opacity-5 transition-opacity duration-500 z-20" style={{
                background: 'radial-gradient(ellipse at center, white, transparent)'
              }} />
            </div>
          </div>
        </div>
      </div>

      {/* IMPROVEMENT 9: Enhanced Scroll Indicator with Animation */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-30 animate-fade-in hidden md:block" style={{ animationDelay: '1s' }}>
        <div className="flex flex-col items-center gap-4 cursor-pointer group">
          <p className="text-white/60 text-xs font-semibold tracking-widest uppercase group-hover:text-white/80 transition-colors duration-300">Scroll to discover</p>
          <div className="relative">
            <svg className="w-6 h-6 text-white/60 group-hover:text-white/80 transition-colors duration-300 animate-bounce-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
