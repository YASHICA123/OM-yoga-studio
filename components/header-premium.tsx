import Link from 'next/link';

export default function HeaderPremium() {
  return (
    <header className="sticky top-0 z-50 py-5 md:py-6">
      {/* Background with premium gradient and backdrop blur */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#5a7358]/90 via-[#6B8869]/85 to-[#7a9678]/80 backdrop-blur-xl" />
      
      {/* Optional subtle top border for definition */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="relative w-full max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          {/* Logo Section - Enhanced Prominence */}
          <Link href="/" className="flex flex-col gap-0.5 group">
            <div className="flex items-baseline gap-2">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-white tracking-tight group-hover:text-white/95 transition-colors duration-300">
                OM Yoga
              </h2>
              <div className="w-1.5 h-1.5 rounded-full bg-[#CDAA7D] group-hover:scale-125 transition-transform duration-300" />
            </div>
            <p className="text-xs md:text-sm text-white/75 font-light tracking-widest uppercase group-hover:text-white/90 transition-colors duration-300">
              By Dr. Sandhya
            </p>
          </Link>

          {/* Desktop Navigation - Enhanced Spacing & Hover Effects */}
          <nav className="hidden md:flex items-center gap-10 lg:gap-14">
            {[
              { label: 'Home', href: '#home' },
              { label: 'About', href: '#about' },
              { label: 'Classes', href: '#programs' },
              { label: 'Schedule', href: '#schedule' },
              { label: 'Reviews', href: '#testimonials' },
              { label: 'Contact', href: '#contact' },
            ].map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative text-white/85 text-sm font-medium tracking-wide hover:text-white transition-colors duration-300 group"
              >
                {item.label}
                {/* Enhanced underline animation */}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-white via-white to-[#CDAA7D] group-hover:w-full transition-all duration-500 origin-left" />
              </Link>
            ))}
          </nav>

          {/* Premium CTA Button - Enhanced Contrast & Hover */}
          <button className="group relative px-6 md:px-7 py-2.5 md:py-3 bg-white/95 hover:bg-white text-[#5a7358] rounded-full text-sm md:text-base font-semibold tracking-wide shadow-lg hover:shadow-2xl active:scale-95 transition-all duration-300 overflow-hidden">
            <span className="relative z-10">Book Free Trial</span>
            {/* Shine effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </button>
        </div>
      </div>
    </header>
  );
}
