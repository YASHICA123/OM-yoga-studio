'use client'

import { useState } from 'react'

const programs = [
  {
    id: 1,
    title: 'Hatha Yoga',
    description: 'A gentle, slower-paced yoga focusing on holding poses and building strength.',
    duration: '60 min',
    level: 'All Levels',
    icon: '🧘',
    color: 'from-primary/20 to-primary/5',
    borderColor: 'border-primary/20',
  },
  {
    id: 2,
    title: 'Vinyasa Flow',
    description: 'Dynamic, flowing practice linking breath with movement for cardiovascular benefits.',
    duration: '75 min',
    level: 'Intermediate',
    icon: '🌊',
    color: 'from-accent/20 to-accent/5',
    borderColor: 'border-accent/20',
  },
  {
    id: 3,
    title: 'Meditation & Mindfulness',
    description: 'Guided meditation practices to cultivate inner peace and mental clarity.',
    duration: '45 min',
    level: 'All Levels',
    icon: '🧠',
    color: 'from-secondary/20 to-secondary/5',
    borderColor: 'border-secondary/20',
  },
  {
    id: 4,
    title: 'Yin Yoga',
    description: 'Deep stretching and relaxation class targeting connective tissues and joints.',
    duration: '90 min',
    level: 'Beginner-Friendly',
    icon: '🌙',
    color: 'from-primary/10 to-accent/10',
    borderColor: 'border-primary/20',
  },
]

export default function Programs() {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  return (
    <section id="classes" className="py-20 bg-gradient-to-b from-white to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider">Our Offerings</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary text-balance">
            Transformative Classes for Every Path
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Choose from our diverse range of yoga and meditation classes designed to meet you where you are on your wellness journey.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program) => (
            <div
              key={program.id}
              onMouseEnter={() => setHoveredId(program.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`group relative p-6 rounded-2xl border-2 ${program.borderColor} bg-gradient-to-br ${program.color} transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer animate-fade-in`}
              style={{ animationDelay: `${program.id * 0.1}s` }}
            >
              <div className="space-y-4">
                {/* Icon */}
                <div className="text-4xl">{program.icon}</div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-foreground">{program.title}</h3>
                  <p className="text-sm text-foreground/60 leading-relaxed">{program.description}</p>
                </div>

                {/* Meta info */}
                <div className="flex items-center justify-between pt-4 border-t border-border/30">
                  <div className="space-y-1">
                    <p className="text-xs text-foreground/50 uppercase tracking-wider">Duration</p>
                    <p className="text-sm font-semibold text-foreground">{program.duration}</p>
                  </div>
                  <div className="space-y-1 text-right">
                    <p className="text-xs text-foreground/50 uppercase tracking-wider">Level</p>
                    <p className="text-sm font-semibold text-primary">{program.level}</p>
                  </div>
                </div>

                {/* CTA */}
                <button
                  className={`w-full mt-4 py-2 px-4 bg-primary text-white rounded-full font-medium transition-all duration-300 ${
                    hoveredId === program.id ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  Explore Class
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center space-y-4">
          <p className="text-foreground/60">Ready to transform your practice?</p>
          <button className="px-8 py-4 bg-primary text-white rounded-full hover:bg-primary/90 transition-all hover:shadow-lg font-semibold">
            View Full Schedule
          </button>
        </div>
      </div>
    </section>
  )
}
