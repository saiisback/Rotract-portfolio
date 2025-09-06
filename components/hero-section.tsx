"use client"

import { Button } from "@/components/ui/button"
import ParticleBackground from "@/components/particle-background"

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParticleBackground />

      <div className="relative z-20 text-center max-w-4xl mx-auto px-6">
        <div className="mb-8">
          <blockquote className="font-serif text-xl md:text-2xl text-primary/90 italic mb-4 text-balance">
            "Happiness can be found, even in the darkest of times, if one only remembers to turn on the light."
          </blockquote>
          <cite className="text-muted-foreground text-sm">— Albus Dumbledore</cite>
        </div>

        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 text-balance">
          Rotaract Club of <span className="text-primary">Excellence</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty leading-relaxed">
          Where young leaders unite to create lasting change, forge meaningful connections, and illuminate the path to a
          better tomorrow.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            className="sharp bg-primary text-primary-foreground hover:bg-primary/90 glow-gold transition-all duration-300 px-8 py-4 text-lg font-semibold"
          >
            Begin Your Journey
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="sharp border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 px-8 py-4 text-lg bg-transparent"
          >
            Discover More
          </Button>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/50 sharp flex justify-center">
            <div className="w-1 h-3 bg-primary mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
