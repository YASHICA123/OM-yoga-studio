const testimonials = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    role: 'Yoga Student, 2 years',
    quote: 'Om Yoga And Meditation Centre transformed my life. The classes are incredibly calming, and the instructors truly care about each student\'s journey.',
    rating: 5,
    avatar: 'SM',
  },
  {
    id: 2,
    name: 'James Chen',
    role: 'Meditation Practitioner, 1 year',
    quote: 'The meditation sessions here have helped me manage stress and find inner peace. I recommend Om Yoga And Meditation Centre to everyone.',
    rating: 5,
    avatar: 'JC',
  },
  {
    id: 3,
    name: 'Emma Rodriguez',
    role: 'Regular Student, 3 years',
    quote: 'The community at Om Yoga And Meditation Centre is welcoming and supportive. It\'s more than just a yoga studio; it\'s a sanctuary.',
    rating: 5,
    avatar: 'ER',
  },
  {
    id: 4,
    name: 'Michael Park',
    role: 'New Member, 2 months',
    quote: 'As a beginner, I was nervous about trying yoga. The instructors made me feel welcome and guided me every step.',
    rating: 5,
    avatar: 'MP',
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider">Client Stories</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary text-balance">
            Hear From Our Community
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Discover how our students have transformed their lives through dedicated practice and our supportive community.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="p-8 rounded-2xl bg-gradient-to-br from-background to-white border border-border shadow-sm hover:shadow-lg transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 fill-accent text-accent"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-lg text-foreground/80 leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold text-sm">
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

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <p className="text-4xl font-bold text-primary">500+</p>
            <p className="text-foreground/60">Happy Students</p>
          </div>
          <div className="space-y-2">
            <p className="text-4xl font-bold text-primary">4.9★</p>
            <p className="text-foreground/60">Average Rating</p>
          </div>
          <div className="space-y-2">
            <p className="text-4xl font-bold text-primary">50+</p>
            <p className="text-foreground/60">Classes Monthly</p>
          </div>
        </div>
      </div>
    </section>
  )
}
