'use client'

export default function MobileFooterCTA() {
  const handleScroll = (sectionId: string) => {
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const menuItems = [
    { label: 'Home', id: 'hero-enhanced' },
    { label: 'About Us', id: 'about-me' },
    { label: 'Reviews', id: 'testimonials-improved' },
    { label: 'Contact', id: 'contact-improved' },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 md:hidden bg-primary text-white border-t border-primary/40 shadow-2xl z-50">
      <div className="max-w-7xl mx-auto px-2 py-2 flex gap-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleScroll(item.id)}
            className="flex-1 flex items-center justify-center px-2 py-3 rounded-lg font-medium hover:bg-primary/80 transition-all duration-300 text-xs sm:text-sm whitespace-nowrap"
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  )
}
