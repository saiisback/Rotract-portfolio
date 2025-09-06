"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: "", email: "", subject: "", message: "" })
    }, 3000)
  }

  return (
    <section id="contact" className="py-24 px-6 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            <span className="text-primary">Owl</span> Post
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Send us a message and let us know how we can help you join our mission of service and leadership.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="glass sharp p-6 glow-gold">
              <h3 className="font-serif text-xl font-bold text-foreground mb-4">Get in Touch</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-primary/20 sharp flex items-center justify-center">
                    <span className="text-primary">📧</span>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="text-foreground">contact@rotaractexcellence.org</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-primary/20 sharp flex items-center justify-center">
                    <span className="text-primary">📱</span>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="text-foreground">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-primary/20 sharp flex items-center justify-center">
                    <span className="text-primary">📍</span>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Address</p>
                    <p className="text-foreground">
                      123 Excellence Street
                      <br />
                      Leadership City, LC 12345
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass sharp p-6 glow-gold">
              <h3 className="font-serif text-xl font-bold text-foreground mb-4">Meeting Times</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Regular Meetings</span>
                  <span className="text-foreground">Every 2nd Thursday, 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Board Meetings</span>
                  <span className="text-foreground">First Monday, 6:30 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Social Events</span>
                  <span className="text-foreground">Monthly (Check Calendar)</span>
                </div>
              </div>
            </div>

            <div className="glass sharp p-6 glow-gold">
              <h3 className="font-serif text-xl font-bold text-foreground mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                {[
                  { name: "Facebook", icon: "📘" },
                  { name: "Instagram", icon: "📷" },
                  { name: "LinkedIn", icon: "💼" },
                  { name: "Twitter", icon: "🐦" },
                ].map((social) => (
                  <button
                    key={social.name}
                    className="w-12 h-12 bg-primary/20 sharp flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 group"
                  >
                    <span className="text-primary group-hover:text-primary-foreground">{social.icon}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="glass sharp p-8 glow-gold">
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-primary sharp mx-auto mb-6 flex items-center justify-center">
                  <span className="text-2xl">🦉</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Message Sent!</h3>
                <p className="text-muted-foreground">
                  Your owl has been dispatched! We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                  <input
                    type="text"
                    required
                    className="w-full p-3 bg-input border border-primary/35 sharp text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                  <input
                    type="email"
                    required
                    className="w-full p-3 bg-input border border-primary/35 sharp text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Subject</label>
                  <select
                    required
                    className="w-full p-3 bg-input border border-primary/35 sharp text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    value={formData.subject}
                    onChange={(e) => handleInputChange("subject", e.target.value)}
                  >
                    <option value="">Select a subject</option>
                    <option value="membership">Membership Inquiry</option>
                    <option value="partnership">Partnership Opportunity</option>
                    <option value="volunteer">Volunteer Interest</option>
                    <option value="event">Event Information</option>
                    <option value="general">General Question</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                  <textarea
                    required
                    rows={6}
                    className="w-full p-3 bg-input border border-primary/35 sharp text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Tell us how we can help you..."
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full sharp bg-primary text-primary-foreground hover:bg-primary/90 glow-gold py-3"
                >
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
