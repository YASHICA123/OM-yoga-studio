'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

export default function HeaderRefined() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about-me' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-[#5a7358]/85 via-[#6B8869]/85 to-[#7a9678]/85 backdrop-blur-xl border-b border-white/10 shadow-lg hover:shadow-xl transition-shadow duration-300">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo - Refined */}
          <Link href="/" className="flex items-center gap-3 group">
            <img 
              src="/Screenshot 2026-03-02 232153.png" 
              alt="Om Yoga Center Logo" 
              className="h-12 w-auto object-contain group-hover:scale-110 transition-transform duration-300"
            />
            <div className="hidden sm:block space-y-0.5">
              <div className="font-serif font-bold text-lg text-white tracking-tight">Om Yoga</div>
              <p className="text-xs text-white/70 font-light">Dr. Sandhya</p>
            </div>
          </Link>

          {/* Desktop Navigation - Refined with better spacing */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-white/80 hover:text-white transition-colors text-sm font-medium relative group rounded-lg hover:bg-white/10"
              >
                {item.label}
                <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-gradient-to-r from-white to-white/50 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
              </a>
            ))}
          </div>

          {/* Premium CTA Button - Enhanced */}
          <div className="hidden sm:block">
            <a href="#contact" className="group relative px-7 py-3 bg-white text-[#6B8869] rounded-full hover:bg-white/95 transition-all duration-300 font-semibold text-sm shadow-xl hover:shadow-2xl hover:scale-105 overflow-hidden inline-block">
              <span className="relative z-10 flex items-center justify-center gap-2">
                Call to Us
                <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 transform translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 hover:bg-white/10 rounded-lg transition-colors text-white"
          >
            {isOpen ? <X size={24} strokeWidth={2} /> : <Menu size={24} strokeWidth={2} />}
          </button>
        </div>

        {/* Mobile Navigation - Refined */}
        {isOpen && (
          <div className="lg:hidden pb-6 space-y-2 border-t border-white/10 pt-4 animate-fade-in">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block text-white/80 hover:text-white transition-colors py-3 px-4 rounded-lg hover:bg-white/10 text-sm font-medium"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a href="#contact" className="w-full px-7 py-3 bg-white text-[#6B8869] rounded-full hover:bg-white/95 transition-colors font-semibold text-sm mt-4 shadow-lg block text-center">
              Call to Us
            </a>
          </div>
        )}
      </nav>
    </header>
  )
}
