"use client";

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { motion } from "framer-motion"
import { Calendar, MapPin, Users, Clock, Star, Heart, Award, Globe } from "lucide-react"

export default function EventsPage() {
  const events = [
    {
      id: 1,
      title: "Diwali Celebrations",
      description: "Bringing joy to underserved communities through festive celebrations and cultural exchange.",
      date: "November 15, 2024",
      time: "6:00 PM - 10:00 PM",
      location: "Community Center, Bangalore",
      attendees: 150,
      category: "Community Service",
      image: "/placeholder.jpg",
      featured: true
    },
    {
      id: 2,
      title: "Grain of Hope",
      description: "Food security initiative focusing on providing nutritious meals to families in need.",
      date: "December 10, 2024",
      time: "9:00 AM - 5:00 PM",
      location: "Multiple Locations",
      attendees: 200,
      category: "Food Security",
      image: "/placeholder.jpg",
      featured: false
    },
    {
      id: 3,
      title: "Swachh Hi Seva",
      description: "Clean Bangalore campaign mobilizing citizens for a cleaner and greener city.",
      date: "January 20, 2025",
      time: "7:00 AM - 12:00 PM",
      location: "Cubbon Park, Bangalore",
      attendees: 300,
      category: "Environment",
      image: "/placeholder.jpg",
      featured: true
    },
    {
      id: 4,
      title: "Education for All",
      description: "Digital literacy program for senior citizens and computer skills training.",
      date: "February 5, 2025",
      time: "10:00 AM - 4:00 PM",
      location: "Senior Center, Bangalore",
      attendees: 75,
      category: "Education",
      image: "/placeholder.jpg",
      featured: false
    },
    {
      id: 5,
      title: "Women Empowerment Workshop",
      description: "Skills development and entrepreneurship training for women in the community.",
      date: "March 8, 2025",
      time: "9:00 AM - 6:00 PM",
      location: "Conference Hall, Bangalore",
      attendees: 100,
      category: "Empowerment",
      image: "/placeholder.jpg",
      featured: true
    },
    {
      id: 6,
      title: "Mental Health Awareness",
      description: "Raising awareness about mental health and providing support resources.",
      date: "April 15, 2025",
      time: "2:00 PM - 6:00 PM",
      location: "Public Library, Bangalore",
      attendees: 120,
      category: "Health",
      image: "/placeholder.jpg",
      featured: false
    }
  ]

  return (
    <main className="min-h-screen text-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
         
            
            <h1 className="text-6xl md:text-7xl font-serif mb-8 tracking-wide bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              Our Events
            </h1>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Join us in creating meaningful change through our diverse range of community events and initiatives.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group relative"
              >
                {/* Feature Block Animated Card */}
                <div className="relative h-full bg-black border border-yellow-400/20 overflow-hidden group-hover:border-yellow-400/40 transition-all duration-500">
                  {/* Background Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Featured Badge */}
                  {event.featured && (
                    <div className="absolute top-4 right-4 z-10">
                      <div className="bg-yellow-400 text-black px-3 py-1 text-sm font-medium flex items-center gap-1">
                        <Star className="w-4 h-4" />
                        Featured
                      </div>
                    </div>
                  )}

                  {/* Content */}
                  <div className="relative z-10 p-6 h-full flex flex-col">
                    {/* Category */}
                    <div className="mb-4">
                      <span className="inline-block bg-yellow-400/20 text-yellow-400 px-3 py-1 text-sm font-medium">
                        {event.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-serif text-white mb-4 group-hover:text-yellow-400 transition-colors">
                      {event.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-300 text-sm leading-relaxed mb-6 flex-1">
                      {event.description}
                    </p>

                    {/* Event Details */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3 text-sm text-gray-400">
                        <Calendar className="w-4 h-4 text-yellow-400" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-400">
                        <Clock className="w-4 h-4 text-yellow-400" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-400">
                        <MapPin className="w-4 h-4 text-yellow-400" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-400">
                        <Users className="w-4 h-4 text-yellow-400" />
                        <span>{event.attendees} attendees</span>
                      </div>
                    </div>

                    {/* Action Button */}
                    <button className="w-full bg-yellow-400 text-black hover:bg-yellow-500 transition-all duration-300 font-medium py-3 group-hover:scale-105 transform">
                      Register Now
                    </button>
                  </div>

                  {/* Hover Effect Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-yellow-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-yellow-400/5 to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-6 bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              Ready to Make a Difference?
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Join our community of changemakers and be part of events that create lasting impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-yellow-400 text-black hover:bg-yellow-500 transition-all duration-300 font-medium px-8 py-4">
                Join Our Events
              </button>
              <button className="border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all duration-300 font-medium px-8 py-4">
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
