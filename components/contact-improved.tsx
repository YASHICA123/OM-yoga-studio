'use client'

export default function ContactImproved() {
  return (
    <section id="contact" className="relative py-14 md:py-24 lg:py-32 bg-gradient-to-b from-white via-[#6B8869]/3 to-[#6B8869]/10 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-40 right-0 w-96 h-96 rounded-full bg-gradient-to-bl from-primary/10 to-transparent blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main CTA Section */}
        <div className="text-center mb-10 md:mb-16 space-y-5 md:space-y-6">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2">
            <span className="text-sm font-semibold text-primary">🎯 GET STARTED</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-primary leading-tight">
            Begin Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Wellness Journey</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto leading-relaxed">
            Whether you're looking to improve your flexibility, reduce stress, or explore the deeper spiritual aspects of yoga—Dr. Sandhya is here to guide you every step of the way.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Contact info & Benefits */}
          <div className="space-y-10">
            {/* Contact Methods */}
            <div className="space-y-6">
              <h3 className="text-2xl font-serif font-bold text-primary">Connect With Us</h3>
              
              <div className="space-y-5">
                {/* Phone */}
                <div className="flex gap-4 p-5 rounded-xl hover:bg-white/50 transition-all group">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-accent to-accent/70 text-white shadow-lg group-hover:scale-110 transition-transform">
                      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Phone / WhatsApp</p>
                    <a href="tel:+919876543210" className="text-primary hover:text-primary/80 transition-colors font-medium">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex gap-4 p-5 rounded-xl hover:bg-white/50 transition-all group">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-primary/70 text-white shadow-lg group-hover:scale-110 transition-transform">
                      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Located in Kaithal</p>
                    <p className="text-foreground/60">Haryana, India</p>
                    <p className="text-sm text-foreground/50 mt-1">Online and Offline Classes Available</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4 p-5 rounded-xl hover:bg-white/50 transition-all group">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-accent to-accent/70 text-white shadow-lg group-hover:scale-110 transition-transform">
                      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Class Hours</p>
                    <p className="text-foreground/60 text-sm">
                      Morning & Evening Classes<br />
                      Flexible Scheduling Available
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Benefits List */}
            <div className="space-y-4 pt-6 border-t border-primary/10">
              <h3 className="font-semibold text-foreground">What to Expect:</h3>
              <div className="space-y-3">
                {[
                  'Free consultation call to understand your goals',
                  'Personalized yoga program tailored to your needs',
                  'Expert guidance from a 20+ years certified teacher',
                  'Flexible online and offline class options',
                  'One-on-one attention and progress tracking'
                ].map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-primary mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-foreground/80">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right side - Location & Map */}
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-primary/10 h-full">
              {/* Map Container */}
              <div className="w-full h-[300px] sm:h-[420px] md:h-[500px] relative">
                <iframe 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  loading="lazy" 
                  allowFullScreen 
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.7863847521526!2d76.40349!3d29.1869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391055555555555d%3A0x123456789!2sOm%20Yoga%20and%20Meditation%20Centre!5e0!3m2!1sen!2sin!4v1234567890"
                />
              </div>

              {/* Address Info */}
              <div className="p-8 md:p-10">
                <h3 className="text-2xl font-serif font-bold text-primary mb-4">Our Location</h3>
                
                <div className="space-y-6">
                  {/* Address */}
                  <div className="space-y-2">
                    <div className="flex gap-3 items-start">
                      <div className="flex-shrink-0 mt-1">
                        <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary/10 text-primary">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </div>
                      </div>
                      <div>
                        <p className="font-semibold text-foreground mb-1">Address</p>
                        <p className="text-foreground/70 leading-relaxed">
                          Unnamed Road, Rishi Nagar<br />
                          Kaithal, Haryana 136027<br />
                          India
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Quick Links */}
                  <div className="space-y-3 pt-6 border-t border-primary/10">
                    <a 
                      href="https://www.google.com/maps/search/?api=1&query=Om+Yoga+and+Meditation+Centre+Kaithal"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full px-4 py-3 bg-primary/10 text-primary rounded-lg hover:bg-primary hover:text-white transition-all font-semibold text-center"
                    >
                      Open Google Maps
                    </a>
                    <button className="w-full px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all font-semibold">
                      Get Directions
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
