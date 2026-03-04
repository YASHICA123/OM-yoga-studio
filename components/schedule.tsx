'use client'

import { useState } from 'react'

const schedule = {
  Monday: [
    { time: '6:00 AM', class: 'Hatha Yoga', instructor: 'Sarah', level: 'All Levels' },
    { time: '9:30 AM', class: 'Vinyasa Flow', instructor: 'Marcus', level: 'Intermediate' },
    { time: '6:00 PM', class: 'Meditation', instructor: 'Priya', level: 'All Levels' },
  ],
  Wednesday: [
    { time: '7:00 AM', class: 'Vinyasa Flow', instructor: 'James', level: 'Intermediate' },
    { time: '10:00 AM', class: 'Yin Yoga', instructor: 'Elena', level: 'Beginner' },
    { time: '7:00 PM', class: 'Hatha Yoga', instructor: 'David', level: 'All Levels' },
  ],
  Friday: [
    { time: '6:00 AM', class: 'Meditation & Mindfulness', instructor: 'Priya', level: 'All Levels' },
    { time: '9:30 AM', class: 'Hatha Yoga', instructor: 'Sarah', level: 'All Levels' },
    { time: '6:30 PM', class: 'Vinyasa Flow', instructor: 'Marcus', level: 'Intermediate' },
  ],
  Saturday: [
    { time: '8:00 AM', class: 'Yin Yoga', instructor: 'Elena', level: 'Beginner' },
    { time: '10:00 AM', class: 'Vinyasa Flow', instructor: 'James', level: 'Intermediate' },
    { time: '2:00 PM', class: 'Meditation Workshop', instructor: 'Priya', level: 'All Levels' },
  ],
}

type DayKey = 'Monday' | 'Wednesday' | 'Friday' | 'Saturday'

export default function Schedule() {
  const [selectedDay, setSelectedDay] = useState<DayKey>('Monday')
  const days: DayKey[] = ['Monday', 'Wednesday', 'Friday', 'Saturday']

  return (
    <section id="schedule" className="py-20 bg-gradient-to-b from-background to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <p className="text-accent font-semibold text-sm uppercase tracking-wider">Weekly Timetable</p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary text-balance">
            Find Your Perfect Time
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Browse our weekly schedule and find classes that fit your lifestyle and goals.
          </p>
        </div>

        {/* Day Selector */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                selectedDay === day
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white border-2 border-border text-foreground hover:border-primary'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Classes List */}
        <div className="max-w-2xl mx-auto space-y-4">
          {schedule[selectedDay].map((classItem, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-white border border-border hover:shadow-lg transition-all duration-300 animate-fade-in flex items-center justify-between group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex-1">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary">{classItem.time}</p>
                  </div>
                  <div className="h-12 w-px bg-border" />
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground">{classItem.class}</h3>
                    <p className="text-sm text-foreground/60">
                      with <span className="font-medium">{classItem.instructor}</span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  {classItem.level}
                </span>
                <button className="px-4 py-2 bg-primary text-white rounded-full hover:bg-primary/90 transition-all opacity-0 group-hover:opacity-100 font-semibold text-sm">
                  Book
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-primary/5 rounded-xl border border-primary/20">
            <p className="text-sm text-foreground/60 uppercase tracking-wider mb-2">Class Duration</p>
            <p className="text-2xl font-bold text-primary">45-90 min</p>
          </div>
          <div className="text-center p-6 bg-accent/5 rounded-xl border border-accent/20">
            <p className="text-sm text-foreground/60 uppercase tracking-wider mb-2">Max Class Size</p>
            <p className="text-2xl font-bold text-accent">15 students</p>
          </div>
          <div className="text-center p-6 bg-secondary/5 rounded-xl border border-secondary/20">
            <p className="text-sm text-foreground/60 uppercase tracking-wider mb-2">Drop-in Rate</p>
            <p className="text-2xl font-bold text-secondary">$20</p>
          </div>
        </div>
      </div>
    </section>
  )
}
