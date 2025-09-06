"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

const events = [
  {
    id: 1,
    title: "Leadership Conclave 2024",
    date: "March 15, 2024",
    time: "9:00 AM - 6:00 PM",
    category: "Leadership",
    description: "Annual gathering of emerging leaders to discuss innovative solutions for community challenges.",
    location: "Grand Ballroom, City Center",
  },
  {
    id: 2,
    title: "Community Service Drive",
    date: "March 22, 2024",
    time: "8:00 AM - 4:00 PM",
    category: "Service",
    description: "Join us for a day of impactful community service activities across multiple locations.",
    location: "Various Community Centers",
  },
  {
    id: 3,
    title: "Networking Gala",
    date: "April 5, 2024",
    time: "7:00 PM - 11:00 PM",
    category: "Networking",
    description: "Elegant evening of networking, recognition, and celebration of our achievements.",
    location: "Luxury Hotel Ballroom",
  },
  {
    id: 4,
    title: "Youth Mentorship Workshop",
    date: "April 12, 2024",
    time: "2:00 PM - 5:00 PM",
    category: "Education",
    description: "Interactive workshop focused on developing mentorship skills for youth development.",
    location: "University Conference Hall",
  },
  {
    id: 5,
    title: "Environmental Action Day",
    date: "April 20, 2024",
    time: "6:00 AM - 2:00 PM",
    category: "Environment",
    description: "Tree plantation and environmental awareness campaign in partnership with local authorities.",
    location: "City Park & Surroundings",
  },
  {
    id: 6,
    title: "International Fellowship Night",
    date: "May 3, 2024",
    time: "6:30 PM - 10:00 PM",
    category: "Fellowship",
    description: "Cultural exchange and fellowship with international Rotaract clubs via virtual connection.",
    location: "Club Headquarters",
  },
]

const categories = ["All", "Leadership", "Service", "Networking", "Education", "Environment", "Fellowship"]

export default function EventsSection() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedEvent, setSelectedEvent] = useState<(typeof events)[0] | null>(null)

  const filteredEvents = activeCategory === "All" ? events : events.filter((event) => event.category === activeCategory)

  return (
    <section id="events" className="py-24 px-6 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            The <span className="text-primary">Time-Turner</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Discover upcoming events and opportunities to engage, learn, and make a difference in our community.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              className={`sharp transition-all duration-300 ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground glow-gold"
                  : "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event, index) => (
            <div
              key={event.id}
              className="glass sharp p-6 glow-gold transition-all duration-300 hover:scale-105 cursor-pointer group"
              onClick={() => setSelectedEvent(event)}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-primary text-sm font-semibold px-3 py-1 bg-primary/20 sharp">
                  {event.category}
                </span>
                <div className="w-8 h-8 bg-primary/20 sharp flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                  <span className="text-primary group-hover:text-primary-foreground text-xs">→</span>
                </div>
              </div>

              <h3 className="font-serif text-xl font-bold text-foreground mb-3 text-balance">{event.title}</h3>

              <div className="space-y-2 text-sm text-muted-foreground mb-4">
                <p>📅 {event.date}</p>
                <p>🕐 {event.time}</p>
                <p>📍 {event.location}</p>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed">{event.description}</p>
            </div>
          ))}
        </div>

        {selectedEvent && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <div className="glass sharp p-8 max-w-2xl w-full glow-gold">
              <div className="flex justify-between items-start mb-6">
                <h3 className="font-serif text-2xl font-bold text-foreground text-balance">{selectedEvent.title}</h3>
                <Button
                  variant="ghost"
                  className="sharp text-muted-foreground hover:text-foreground"
                  onClick={() => setSelectedEvent(null)}
                >
                  ✕
                </Button>
              </div>

              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <p>
                    <strong>Date:</strong> {selectedEvent.date}
                  </p>
                  <p>
                    <strong>Time:</strong> {selectedEvent.time}
                  </p>
                  <p>
                    <strong>Category:</strong> {selectedEvent.category}
                  </p>
                  <p>
                    <strong>Location:</strong> {selectedEvent.location}
                  </p>
                </div>
                <p className="text-muted-foreground leading-relaxed">{selectedEvent.description}</p>
              </div>

              <div className="flex gap-4">
                <Button className="sharp bg-primary text-primary-foreground hover:bg-primary/90 glow-gold">
                  Register Now
                </Button>
                <Button
                  variant="outline"
                  className="sharp border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                >
                  Add to Calendar
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
