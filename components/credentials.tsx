export default function Credentials() {
  const credentials = [
    { icon: '⏱️', title: '20+ Years', subtitle: 'Teaching Experience' },
    { icon: '🎓', title: 'QCI Certified', subtitle: 'Expert in Yoga' },
    { icon: '📚', title: 'Diploma', subtitle: 'in Ayurveda' },
    { icon: '🏆', title: 'M.A. Degree', subtitle: 'in Yoga' },
  ]

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-[#6B8869]/10 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {credentials.map((cred, index) => (
            <div 
              key={index} 
              className="text-center p-6 rounded-xl hover:bg-white/50 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl mb-3">{cred.icon}</div>
              <h3 className="font-serif font-bold text-lg text-primary mb-1">
                {cred.title}
              </h3>
              <p className="text-sm text-foreground/60">
                {cred.subtitle}
              </p>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="mt-12 flex items-center gap-4 justify-center">
          <div className="h-1 w-12 bg-gradient-to-r from-transparent to-primary/30" />
          <p className="text-foreground/50 text-sm font-semibold tracking-widest uppercase">Premium Wellness Guide</p>
          <div className="h-1 w-12 bg-gradient-to-l from-transparent to-primary/30" />
        </div>
      </div>
    </section>
  )
}
