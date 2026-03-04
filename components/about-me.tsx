export default function AboutMe() {
  return (
    <section id="about-me" className="relative py-12 md:py-16 bg-gradient-to-b from-white via-primary/5 to-white overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-gradient-to-br from-primary/8 to-transparent blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-gradient-to-tl from-accent/8 to-transparent blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left content - Fade in from left */}
          <div className="space-y-8 animate-slide-in-left">
            <div className="space-y-5">
              <p className="text-accent font-semibold text-xs uppercase tracking-[0.2em]">Meet Your Guide</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary leading-tight">
                Dr. Sandhya
              </h2>
            </div>

            <div className="space-y-6 text-lg text-foreground/70 leading-relaxed" style={{ lineHeight: '1.8' }}>
              <p>
                I am a dedicated <span className="font-semibold text-primary">naturopath and yoga teacher</span> with over <span className="font-semibold text-primary">20 years of experience</span> in the field of yoga and holistic wellness. Yoga is not just my profession — it is my way of life, my discipline, and my devotion.
              </p>

              <div className="bg-white rounded-2xl p-6 shadow-md border border-primary/10">
                <p className="font-semibold text-primary mb-3">My Credentials:</p>
                <ul className="space-y-2 text-foreground/60">
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1">✓</span>
                    <span>Diploma in Ayur-Veda</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1">✓</span>
                    <span>M.A. in Yoga</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary mt-1">✓</span>
                    <span>QCI (Quality Council of India) certified Yoga Expert</span>
                  </li>
                </ul>
              </div>

              <p>
                My approach <span className="font-semibold text-primary">blends traditional yogic wisdom with naturopathy and Ayurvedic principles</span>, helping individuals heal naturally and live balanced, healthy lives.
              </p>

              <p className="pt-4">
                I run my yoga center, <span className="font-semibold text-primary">"Om Yoga and Meditation Center"</span>, in Kaithal, Haryana, conducting both offline classes and online yoga sessions for students worldwide.
              </p>
            </div>

            <div className="pt-4">
              <button className="px-10 py-4 bg-primary text-white rounded-full hover:bg-primary/90 transition-all hover:shadow-lg hover:scale-105 font-semibold inline-block text-base">
                Connect With Me
              </button>
            </div>
          </div>

          {/* Right image - Fade in from right */}
          <div className="relative order-1 md:order-2 animate-slide-in-right">
            <div className="relative w-full h-[320px] sm:h-[420px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-500">
              <img 
                src="/Screenshot 2026-03-04 140733.png" 
                alt="Dr. Sandhya Arya - Yoga Teacher and Naturopath" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/15 via-transparent to-transparent" />
            </div>
            
            <div className="absolute inset-0 -z-10 rounded-3xl bg-primary/10 blur-2xl transform translate-y-8 scale-95" />

            {/* Mission Statement Card */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-lg border-2 border-primary/20 max-w-xs hidden sm:block">
              <p className="text-sm font-semibold text-primary mb-2">My Mission:</p>
              <p className="text-foreground/70 text-sm leading-relaxed">
                Spread authentic yoga knowledge to help people achieve healthier bodies, calmer minds, and happier lives through natural healing.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom tagline */}
        <div className="mt-16 text-center border-t border-primary/10 pt-12">
          <p className="text-2xl md:text-3xl font-serif font-semibold text-primary italic">
            Just Yoga. Just You. Just Wellness.
          </p>
        </div>
      </div>
    </section>
  )
}
