const galleryItems = [
  {
    id: 1,
    title: 'Morning Hatha Session',
    category: 'Classes',
    color: 'from-primary/40 to-primary/20',
  },
  {
    id: 2,
    title: 'Meditation Retreat',
    category: 'Events',
    color: 'from-accent/40 to-accent/20',
  },
  {
    id: 3,
    title: 'Yoga Community Gathering',
    category: 'Community',
    color: 'from-secondary/40 to-secondary/20',
  },
  {
    id: 4,
    title: 'Sunset Vinyasa Flow',
    category: 'Classes',
    color: 'from-primary/30 to-accent/30',
  },
  {
    id: 5,
    title: 'Our Peaceful Studio',
    category: 'Facility',
    color: 'from-green-300/40 to-primary/20',
  },
  {
    id: 6,
    title: 'Student Success Stories',
    category: 'Community',
    color: 'from-accent/40 to-secondary/20',
  },
]

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider">Visual Journey</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary text-balance">
            Experience Om Yoga And Meditation Centre
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Explore moments of peace, growth, and community from our studio.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={item.id}
              className={`group relative h-64 rounded-xl overflow-hidden cursor-pointer animate-fade-in`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} transition-transform duration-300 group-hover:scale-110`} />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                <p className="text-sm text-white/80 uppercase tracking-wider mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.category}
                </p>
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-white text-balance leading-tight">
                  {item.title}
                </h3>
              </div>

              {/* Hover action */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button className="px-6 py-2 bg-white text-primary rounded-full font-semibold hover:bg-white/90 transition-colors">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center space-y-4">
          <p className="text-foreground/60">Follow us on social media for daily inspiration</p>
          <div className="flex justify-center gap-4">
            {['Instagram', 'Facebook', 'YouTube'].map((platform) => (
              <a
                key={platform}
                href="#"
                className="px-6 py-3 bg-primary/10 text-primary rounded-full hover:bg-primary hover:text-white transition-all font-medium"
              >
                {platform}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
