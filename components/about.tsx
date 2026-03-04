export default function About() {
  return (
    <section id="about" className="relative py-12 md:py-16 bg-white overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft radial gradient top left */}
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-gradient-to-br from-primary/8 to-transparent blur-3xl" />
        {/* Soft radial gradient bottom right */}
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-gradient-to-tl from-accent/8 to-transparent blur-3xl" />
        {/* Abstract soft shape */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-r from-primary/3 to-accent/3 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left image - Fade in from left */}
          <div className="relative order-2 md:order-1 animate-slide-in-left">
            <div className="relative w-full h-[450px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-500">
              <img 
                src="/Screenshot 2026-03-03 130907.png" 
                alt="Meditation session at Om Yoga And Meditation Centre" 
                className="w-full h-full object-cover"
              />
              {/* Subtle overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/15 via-transparent to-transparent" />
            </div>
            
            {/* Floating effect - soft shadow beneath */}
            <div className="absolute inset-0 -z-10 rounded-3xl bg-primary/10 blur-2xl transform translate-y-8 scale-95" />
          </div>

          {/* Right content - Fade in from right */}
          <div className="space-y-8 order-1 md:order-2 animate-slide-in-right">
            <div className="space-y-5">
              <p className="text-accent font-semibold text-xs uppercase tracking-[0.2em]">About Om Yoga And Meditation Centre</p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary leading-tight">
                Embrace the Journey Within
              </h2>
            </div>

            <p className="text-lg md:text-xl text-foreground/70 leading-relaxed max-w-xl" style={{ lineHeight: '1.8' }}>
              Founded in 2014, Om Yoga And Meditation Centre has been dedicated to creating a transformative space where individuals from all walks of life can discover the profound benefits of yoga and meditation. Our mission is to guide you toward physical wellness, mental clarity, and spiritual growth.
            </p>

            {/* Core values - With refined spacing */}
            <div className="space-y-8 pt-6">
              <div className="flex gap-5">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-2xl bg-primary/10 text-primary">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-xl font-semibold text-foreground">Authentic Teaching</h3>
                  <p className="text-foreground/60 leading-relaxed">Rooted in ancient yoga traditions, blended with modern wellness science</p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-2xl bg-accent/10 text-accent">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                    </svg>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-xl font-semibold text-foreground">Personalized Attention</h3>
                  <p className="text-foreground/60 leading-relaxed">Small class sizes ensure every student receives individual care and guidance</p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-2xl bg-primary/10 text-primary">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                    </svg>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-xl font-semibold text-foreground">Welcoming Community</h3>
                  <p className="text-foreground/60 leading-relaxed">A supportive environment where everyone is accepted regardless of experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
