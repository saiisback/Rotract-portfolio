"use client";

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { motion } from "framer-motion"
import { Crown, Award, Users, Calendar, Target, Heart, Star, Trophy } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="min-h-screen  text-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-4 mb-8">
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
              <Crown className="w-8 h-8 text-yellow-400" />
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-serif mb-8 tracking-wide bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              Our Sacred Mission
            </h1>
            
            <blockquote className="text-xl md:text-2xl text-gray-300 italic max-w-4xl mx-auto leading-relaxed mb-6">
              "To serve communities with compassion, creativity, and integrity - fostering personal growth, leadership, and lasting social impact through collaboration and inclusive service."
            </blockquote>
            
            <p className="text-lg text-yellow-400 font-medium">
              - Rotaract Club of Bangalore Oasis
            </p>
          </motion.div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-serif mb-6 tracking-wide bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              Our Journey Through Time
            </h2>
          </motion.div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-yellow-400 to-yellow-600"></div>
            
            <div className="space-y-16">
              {/* July 2024 - The Royal Charter */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="relative flex items-start"
              >
                <div className="relative z-10 w-16 h-16 rounded-full bg-yellow-400 border-4 border-yellow-400 flex items-center justify-center">
                  <Crown className="w-8 h-8 text-black" />
                </div>
                
                <div className="ml-12 flex-1">
                  <div className="bg-gradient-to-r from-yellow-400/10 to-transparent border border-yellow-400/30 rounded-2xl p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <Calendar className="w-6 h-6 text-yellow-400" />
                      <span className="text-2xl font-bold text-yellow-400">July 2024</span>
                    </div>
                    
                    <h3 className="text-3xl font-serif text-white mb-4">The Royal Charter</h3>
                    
                    <p className="text-gray-300 text-lg leading-relaxed">
                      What began as a small group of driven youth came together with one shared dream - to serve with purpose and lead with integrity. With collaboration at its heart, our club was officially chartered on 25 July 2024.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* 2024 - Establishing the Kingdom */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative flex items-start"
              >
                <div className="relative z-10 w-16 h-16 rounded-full bg-yellow-400 border-4 border-yellow-400 flex items-center justify-center">
                  <Users className="w-8 h-8 text-black" />
                </div>
                
                <div className="ml-12 flex-1">
                  <div className="bg-gradient-to-r from-yellow-400/10 to-transparent border border-yellow-400/30 rounded-2xl p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <Target className="w-6 h-6 text-yellow-400" />
                      <span className="text-2xl font-bold text-yellow-400">2024</span>
                    </div>
                    
                    <h3 className="text-3xl font-serif text-white mb-4">Establishing the Kingdom</h3>
                    
                    <p className="text-gray-300 text-lg leading-relaxed">
                      As our numbers grew, so did our ambitions. Monthly meetings evolved into brainstorming sessions, events, and initiatives. We launched early projects centered on education, hygiene awareness, and community cleanups.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* 2024 - Royal Proclamations */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative flex items-start"
              >
                <div className="relative z-10 w-16 h-16 rounded-full bg-yellow-400 border-4 border-yellow-400 flex items-center justify-center">
                  <Heart className="w-8 h-8 text-black" />
                </div>
                
                <div className="ml-12 flex-1">
                  <div className="bg-gradient-to-r from-yellow-400/10 to-transparent border border-yellow-400/30 rounded-2xl p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <Star className="w-6 h-6 text-yellow-400" />
                      <span className="text-2xl font-bold text-yellow-400">2024</span>
                    </div>
                    
                    <h3 className="text-3xl font-serif text-white mb-4">Royal Proclamations</h3>
                    
                    <p className="text-gray-300 text-lg leading-relaxed">
                      Diwali Celebrations brought joy to underserved communities. Grain of Hope focused on food security. Swachh Hi Seva mobilized citizens for a cleaner Bangalore. Each event became a tradition binding our members.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Present - Royal Honors */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="relative flex items-start"
              >
                <div className="relative z-10 w-16 h-16 rounded-full bg-yellow-400 border-4 border-yellow-400 flex items-center justify-center">
                  <Trophy className="w-8 h-8 text-black" />
                </div>
                
                <div className="ml-12 flex-1">
                  <div className="bg-gradient-to-r from-yellow-400/10 to-transparent border border-yellow-400/30 rounded-2xl p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <Award className="w-6 h-6 text-yellow-400" />
                      <span className="text-2xl font-bold text-yellow-400">Present</span>
                    </div>
                    
                    <h3 className="text-3xl font-serif text-white mb-4">Royal Honors</h3>
                    
                    <p className="text-gray-300 text-lg leading-relaxed">
                      70+ impactful projects and counting. 2 major events organized every month. President Rtr. Rtn. Pem Kumar won the Best Social Impact Award from Presidency University - a proud moment in our legacy.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-yellow-400/5 to-transparent">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
          >
            <div className="p-8">
              <div className="text-5xl font-bold text-yellow-400 mb-2">70+</div>
              <div className="text-xl text-gray-300">Impactful Projects</div>
            </div>
            <div className="p-8">
              <div className="text-5xl font-bold text-yellow-400 mb-2">2</div>
              <div className="text-xl text-gray-300">Major Events Monthly</div>
            </div>
            <div className="p-8">
              <div className="text-5xl font-bold text-yellow-400 mb-2">1</div>
              <div className="text-xl text-gray-300">Best Social Impact Award</div>
            </div>
          </motion.div>
      </div>
      </section>

      <Footer />
    </main>
  )
}
