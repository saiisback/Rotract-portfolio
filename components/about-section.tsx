"use client"

import { useEffect, useRef } from "react"

const timelineEvents = [
  {
    year: "2020",
    title: "The Founding",
    description:
      "Our club was established with a vision to create meaningful change in our community through service and leadership development.",
  },
  {
    year: "2021",
    title: "First Major Project",
    description:
      "Launched our signature community outreach program, impacting over 500 families in our first year of operation.",
  },
  {
    year: "2022",
    title: "International Recognition",
    description:
      "Received the District Excellence Award for outstanding service and innovative project implementation.",
  },
  {
    year: "2023",
    title: "Expansion & Growth",
    description:
      "Doubled our membership and established partnerships with 15 local organizations to amplify our impact.",
  },
  {
    year: "2024",
    title: "Digital Innovation",
    description:
      "Pioneered digital service initiatives, reaching global communities and setting new standards for modern Rotaract clubs.",
  },
]

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.1 },
    )

    const timelineItems = sectionRef.current?.querySelectorAll(".timeline-item")
    timelineItems?.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            The <span className="text-primary">Pensieve</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Journey through our memories and milestones, where each moment has shaped our commitment to service,
            leadership, and community transformation.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-primary/30"></div>

          {timelineEvents.map((event, index) => (
            <div
              key={event.year}
              className={`timeline-item relative flex items-center mb-16 opacity-0 ${
                index % 2 === 0 ? "justify-start" : "justify-end"
              }`}
            >
              <div
                className={`glass sharp p-8 max-w-md glow-gold transition-all duration-300 hover:scale-105 ${
                  index % 2 === 0 ? "mr-8 md:mr-16" : "ml-8 md:ml-16"
                }`}
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary sharp flex items-center justify-center mr-4">
                    <span className="text-primary-foreground font-bold text-sm">{event.year}</span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground">{event.title}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">{event.description}</p>
              </div>

              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary sharp border-4 border-background"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
