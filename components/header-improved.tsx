'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

export default function HeaderImproved() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About Me', href: '#about-me' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'Get Started', href: '#contact' },
  ]

  return (
    <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-[#5a7358]/80 via-[#6B8869]/80 to-[#7a9678]/80 backdrop-blur-xl border-b border-white/10 shadow-lg">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <img 
              src="/Screenshot 2026-03-02 232153.png" 
              alt="Om Yoga Logo" 
              className="h-12 w-auto object-contain invert group-hover:scale-110 transition-transform duration-300"
            />
            <div className="hidden sm:block">
              <div className="font-serif font-bold text-xl text-white">Om Yoga</div>
              <p className="text-xs text-white/70">By Dr. Sandhya</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-white/80 hover:text-white transition-colors text-sm font-medium relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-white to-white/50 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* Premium CTA Button */}
          <div className="hidden sm:block">
            <button className="group relative px-8 py-3 bg-white text-[#6B8869] rounded-full hover:bg-white/95 transition-all font-semibold text-sm shadow-xl hover:shadow-2xl hover:scale-105 overflow-hidden">
              <span className="relative z-10">Book Free Class</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors text-white"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-6 space-y-3 border-t border-white/10 pt-4 animate-fade-in">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block text-white/80 hover:text-white transition-colors py-2 px-4 rounded-lg hover:bg-white/10 text-sm font-medium"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button className="w-full px-8 py-3 bg-white text-[#6B8869] rounded-full hover:bg-white/95 transition-colors font-semibold text-sm mt-4">
              Book Free Class
            </button>
          </div>
        )}
      </nav>
    </header>
  )
}
