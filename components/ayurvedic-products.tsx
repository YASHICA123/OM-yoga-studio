export default function AyurvedicProducts() {
  const benefits = [
    'Supports healthy digestion and natural detoxification',
    'Helps maintain daily energy, calmness, and balance',
    'Complements yoga and meditation for holistic wellness',
    'Prepared with carefully selected traditional herbal ingredients',
  ]

  return (
    <section
      id="ayurvedic-products"
      className="relative py-12 md:py-16 bg-gradient-to-b from-white via-primary/5 to-accent/5 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -right-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-14 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-5">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c1.5 3 1.5 6-1 8.5S7 15 7 18a5 5 0 1010 0c0-3-1.5-4.5-4-6.5S10.5 6 12 3z" />
            </svg>
            <span className="text-xs font-semibold uppercase tracking-[0.15em]">Ayurvedic Care</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary leading-tight">
            Natural Ayurvedic Wellness Products
          </h2>
          <p className="text-foreground/70 text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mt-4 sm:mt-5">
            Our products are carefully prepared using authentic Ayurvedic principles to support overall health,
            natural healing, and to beautifully complement your yoga and meditation practice.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 xl:gap-14 items-center animate-fade-in">
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden bg-white border border-primary/10 shadow-2xl">
              <img
                src="/Screenshot 2026-03-04 172631.png"
                alt="Ayurvedic wellness product by Om Yoga And Meditation Centre"
                className="w-full h-[300px] sm:h-[380px] lg:h-[420px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-5 -right-5 hidden sm:flex items-center gap-2 bg-white/95 backdrop-blur-sm border border-primary/10 rounded-2xl px-4 py-2.5 shadow-lg">
              <span className="text-accent">🌿</span>
              <span className="text-sm font-medium text-foreground/80">Natural Herbal Formula</span>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-sm border border-primary/10 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-accent">Product Highlight</p>
              <h3 className="text-3xl md:text-4xl font-serif font-bold text-primary">Dr. Sandhya Ayurvedic Wellness Blend</h3>
              <p className="text-foreground/70 leading-relaxed">
                A thoughtfully crafted Ayurvedic wellness formulation created to nourish the body, support inner
                harmony, and elevate your daily routine with traditional herbal wisdom.
              </p>
            </div>

            <ul className="space-y-3">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-foreground/80">
                  <span className="mt-0.5 text-primary">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-primary text-white rounded-full font-semibold hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl w-full sm:w-auto"
              >
                Call Us to Order
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>

            <div className="border-t border-primary/10 pt-4">
              <p className="text-sm text-foreground/70 italic">
                Prepared with authentic Ayurvedic principles under the guidance of Dr. Sandhya.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
