'use client'

import { useState, useEffect } from 'react'

export default function TestimonialsImproved() {
  const [testimonials, setTestimonials] = useState([])
  const [formData, setFormData] = useState({ name: '', role: '', quote: '', rating: 5 })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  // Load reviews from localStorage on mount
  useEffect(() => {
    const savedReviews = localStorage.getItem('yoga_testimonials')
    if (savedReviews) {
      try {
        setTestimonials(JSON.parse(savedReviews))
      } catch (error) {
        console.error('Error loading testimonials:', error)
      }
    }
    setIsLoading(false)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.role || !formData.quote) {
      alert('Please fill in all fields')
      return
    }

    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      const newReview = {
        id: Date.now(),
        name: formData.name,
        role: formData.role,
        quote: formData.quote,
        rating: formData.rating,
        avatar: formData.name.split(' ').map(n => n[0]).join(''),
        verified: false,
      }
      
      const updatedTestimonials = [newReview, ...testimonials]
      setTestimonials(updatedTestimonials)
      
      // Save to localStorage
      localStorage.setItem('yoga_testimonials', JSON.stringify(updatedTestimonials))
      
      setFormData({ name: '', role: '', quote: '', rating: 5 })
      setShowForm(false)
      setIsSubmitting(false)
    }, 500)
  }
  return (
    <section id="testimonials" className="relative py-0 md:py-6 bg-gradient-to-b from-white via-[#6B8869]/5 to-white overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-10 w-40 h-40 rounded-full bg-gradient-to-br from-primary/5 to-transparent blur-3xl" />
        <div className="absolute bottom-40 left-10 w-60 h-60 rounded-full bg-gradient-to-tr from-accent/5 to-transparent blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-12 md:mb-20">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2">
            <span className="text-sm font-semibold text-primary">⭐ TRUSTED BY 500+</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary leading-tight">
            Transform Your Life
          </h2>
          <p className="text-base sm:text-lg text-foreground/60 max-w-2xl mx-auto leading-relaxed">
            Hear how Dr. Sandhya's authentic yoga teachings and holistic approach have helped students achieve physical wellness, mental peace, and spiritual growth.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="group relative bg-white rounded-2xl p-8 border border-primary/10 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Premium badge */}
              <div className="absolute top-6 right-6 flex items-center gap-1 bg-primary/10 rounded-full px-3 py-1">
                {testimonial.verified && (
                  <>
                    <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-xs font-semibold text-primary">Verified</span>
                  </>
                )}
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-lg text-foreground/80 leading-relaxed mb-6 italic font-light">
                "{testimonial.quote}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-primary/10">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold text-base shadow-lg">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-foreground/60">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Review Section */}
        <div className="mb-16 space-y-6">
          {!showForm ? (
            <div className="text-center">
              <button
                onClick={() => setShowForm(true)}
                className="group relative px-10 py-4 bg-primary/10 text-primary rounded-full hover:bg-primary hover:text-white transition-all font-semibold text-lg border-2 border-primary shadow-md hover:shadow-xl hover:scale-105 inline-block"
              >
                <span className="relative z-10">Share Your Experience</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 transform translate-x-full group-hover:translate-x-0 transition-transform duration-500 rounded-full" />
              </button>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto bg-white rounded-2xl p-8 border-2 border-primary/20 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-serif font-bold text-primary">Share Your Review</h3>
                <button
                  onClick={() => setShowForm(false)}
                  className="text-foreground/40 hover:text-foreground text-2xl transition-colors"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Your Name *</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border border-primary/20 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Your Role *</label>
                    <input
                      type="text"
                      placeholder="e.g., Yoga Student, 1 year"
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full px-4 py-3 border border-primary/20 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Rating *</label>
                  <div className="flex gap-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFormData({ ...formData, rating: star })}
                        className="transition-all duration-200"
                      >
                        <svg
                          className={`w-8 h-8 ${
                            star <= formData.rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'fill-gray-300 text-gray-300'
                          }`}
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Your Review *</label>
                  <textarea
                    placeholder="Share your experience with Dr. Sandhya and her teachings..."
                    value={formData.quote}
                    onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-3 border border-primary/20 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all resize-none"
                    required
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Review'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 px-6 py-3 bg-gray-200 text-foreground rounded-lg hover:bg-gray-300 transition-all font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Trust Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 py-10 md:py-12 border-t border-b border-primary/10">
          <div className="text-center space-y-2 p-6 rounded-xl hover:bg-white/50 transition-all">
            <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary">500+</p>
            <p className="text-foreground/60 font-semibold">Happy Students</p>
            <p className="text-sm text-foreground/40">Worldwide</p>
          </div>
          <div className="text-center space-y-2 p-6 rounded-xl hover:bg-white/50 transition-all">
            <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary">4.9★</p>
            <p className="text-foreground/60 font-semibold">Average Rating</p>
            <p className="text-sm text-foreground/40">Highly Trusted</p>
          </div>
          <div className="text-center space-y-2 p-6 rounded-xl hover:bg-white/50 transition-all">
            <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary">20+</p>
            <p className="text-foreground/60 font-semibold">Years Teaching</p>
            <p className="text-sm text-foreground/40">Certified Expert</p>
          </div>
          <div className="text-center space-y-2 p-6 rounded-xl hover:bg-white/50 transition-all">
            <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary">2</p>
            <p className="text-foreground/60 font-semibold">Teaching Modes</p>
            <p className="text-sm text-foreground/40">Online & Offline</p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center py-12 space-y-6">
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-primary">
            Ready to Start Your Journey?
          </h3>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Join hundreds of students who have transformed their lives through Dr. Sandhya's authentic yoga teachings. Your first class is completely free.
          </p>
          <button className="group relative px-10 py-4 bg-primary text-white rounded-full hover:bg-primary/90 transition-all font-semibold text-lg shadow-xl hover:shadow-2xl hover:scale-105 overflow-hidden inline-block">
            <span className="relative z-10">Call to Us</span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 transform translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
          </button>
        </div>
      </div>
    </section>
  )
}
