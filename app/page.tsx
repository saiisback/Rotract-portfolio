import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import EventsSection from "@/components/events-section"
import ProjectsSection from "@/components/projects-section"
import TeamSection from "@/components/team-section"
import JoinSection from "@/components/join-section"
import GallerySection from "@/components/gallery-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"
import { EvervaultCard, Icon } from "@/components/ui/evervault-card"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <HeroSection />
      
      {/* Quick Navigation Cards */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-serif mb-6 tracking-wide">
              Explore Our World
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Discover what makes our Rotaract club special
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Link href="/about">
              <div className="border border-white/[0.2] flex flex-col items-start max-w-sm mx-auto p-4 relative h-[30rem] group cursor-pointer">
                <Icon className="absolute h-6 w-6 -top-3 -left-3 text-white" />
                <Icon className="absolute h-6 w-6 -bottom-3 -left-3 text-white" />
                <Icon className="absolute h-6 w-6 -top-3 -right-3 text-white" />
                <Icon className="absolute h-6 w-6 -bottom-3 -right-3 text-white" />
                
                <EvervaultCard text="About" />
                
                <h3 className="text-white mt-4 text-sm font-light">
                  Learn about our mission, values, and the impact we create in the community.
                </h3>
                <p className="text-sm border font-light border-white/[0.2] rounded-full mt-4 text-white px-2 py-0.5">
                  Discover more
                </p>
              </div>
            </Link>
            
            <Link href="/events">
              <div className="border border-white/[0.2] flex flex-col items-start max-w-sm mx-auto p-4 relative h-[30rem] group cursor-pointer">
                <Icon className="absolute h-6 w-6 -top-3 -left-3 text-white" />
                <Icon className="absolute h-6 w-6 -bottom-3 -left-3 text-white" />
                <Icon className="absolute h-6 w-6 -top-3 -right-3 text-white" />
                <Icon className="absolute h-6 w-6 -bottom-3 -right-3 text-white" />
                
                <EvervaultCard text="Events" />
                
                <h3 className="text-white mt-4 text-sm font-light">
                  Join our upcoming events and activities that bring positive change to our community.
                </h3>
                <p className="text-sm border font-light border-white/[0.2] rounded-full mt-4 text-white px-2 py-0.5">
                  View events
                </p>
              </div>
            </Link>
            
            <Link href="/projects">
              <div className="border border-white/[0.2] flex flex-col items-start max-w-sm mx-auto p-4 relative h-[30rem] group cursor-pointer">
                <Icon className="absolute h-6 w-6 -top-3 -left-3 text-white" />
                <Icon className="absolute h-6 w-6 -bottom-3 -left-3 text-white" />
                <Icon className="absolute h-6 w-6 -top-3 -right-3 text-white" />
                <Icon className="absolute h-6 w-6 -bottom-3 -right-3 text-white" />
                
                <EvervaultCard text="Projects" />
                
                <h3 className="text-white mt-4 text-sm font-light">
                  Explore our ongoing projects and initiatives that make a real difference.
                </h3>
                <p className="text-sm border font-light border-white/[0.2] rounded-full mt-4 text-white px-2 py-0.5">
                  See projects
                </p>
              </div>
            </Link>
            
            <Link href="/team">
              <div className="border border-white/[0.2] flex flex-col items-start max-w-sm mx-auto p-4 relative h-[30rem] group cursor-pointer">
                <Icon className="absolute h-6 w-6 -top-3 -left-3 text-white" />
                <Icon className="absolute h-6 w-6 -bottom-3 -left-3 text-white" />
                <Icon className="absolute h-6 w-6 -top-3 -right-3 text-white" />
                <Icon className="absolute h-6 w-6 -bottom-3 -right-3 text-white" />
                
                <EvervaultCard text="Team" />
                
                <h3 className="text-white mt-4 text-sm font-light">
                  Meet the dedicated leaders and members who drive our mission forward.
                </h3>
                <p className="text-sm border font-light border-white/[0.2] rounded-full mt-4 text-white px-2 py-0.5">
                  Meet team
                </p>
              </div>
            </Link>
            
            <Link href="/gallery">
              <div className="border border-white/[0.2] flex flex-col items-start max-w-sm mx-auto p-4 relative h-[30rem] group cursor-pointer">
                <Icon className="absolute h-6 w-6 -top-3 -left-3 text-white" />
                <Icon className="absolute h-6 w-6 -bottom-3 -left-3 text-white" />
                <Icon className="absolute h-6 w-6 -top-3 -right-3 text-white" />
                <Icon className="absolute h-6 w-6 -bottom-3 -right-3 text-white" />
                
                <EvervaultCard text="Gallery" />
                
                <h3 className="text-white mt-4 text-sm font-light">
                  Browse through our photo gallery showcasing our activities and achievements.
                </h3>
                <p className="text-sm border font-light border-white/[0.2] rounded-full mt-4 text-white px-2 py-0.5">
                  View gallery
                </p>
              </div>
            </Link>
            
          </div>
        </div>
      </section>
      
      <JoinSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
