"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/events", label: "Events" },
    { href: "/projects", label: "Projects" },
    { href: "/team", label: "Team" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/90 backdrop-blur-md border-b border-yellow-400/20" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-serif text-2xl font-bold text-white hover:text-yellow-400 transition-colors">
            Rotaract
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors duration-200 relative group ${
                  pathname === item.href
                    ? "text-yellow-400"
                    : "text-gray-300 hover:text-yellow-400"
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-yellow-400 transition-all duration-200 ${
                  pathname === item.href ? "w-full" : "w-0 group-hover:w-full"
                }`}></span>
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <Button className="hidden md:block bg-yellow-400 text-black hover:bg-yellow-500 transition-all duration-300 font-medium">
              Join Now
            </Button>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-white hover:text-yellow-400 transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 bg-black z-40">
            <div className="flex h-full">
              {/* Navigation Sidebar */}
              <div className="w-80 bg-black border-r border-yellow-400/20 p-8">
                <div className="flex flex-col h-full">
                  {/* Close Button */}
                  <div className="flex justify-end mb-12">
                    <button
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-white hover:text-yellow-400 transition-colors"
                    >
                      <X size={24} />
                    </button>
                  </div>
                  
                  {/* Navigation Links */}
                  <div className="flex-1 space-y-6">
                    {navItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`block text-2xl font-medium transition-colors duration-200 ${
                          pathname === item.href
                            ? "text-yellow-400"
                            : "text-white hover:text-yellow-400"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                  
                  {/* Call to Action Buttons */}
                  <div className="space-y-4 pt-8">
                    <Button className="w-full bg-yellow-400 text-black hover:bg-yellow-500 transition-all duration-300 font-medium py-3">
                      Join Now
                    </Button>
                    <Button variant="outline" className="w-full border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all duration-300 font-medium py-3">
                      Discover More
                    </Button>
                  </div>
                </div>
              </div>
              
              {/* Content Area */}
              <div className="flex-1 p-8 flex flex-col justify-center">
                <div className="max-w-md">
                  <blockquote className="text-white italic text-lg mb-8 leading-relaxed">
                    "Happiness can be found, even in the darkest of times, if one only remembers to turn on the light."
                    <br />
                    <span className="text-yellow-400">— Albus Dumbledore</span>
                  </blockquote>
                  
                  <h1 className="text-4xl font-serif text-white mb-4">
                    Rotaract Club <span className="text-yellow-400">of Excellence</span>
                  </h1>
                  
                  <p className="text-gray-300 text-lg leading-relaxed">
                    Where young leaders unite to create lasting change, forge meaningful connections, and illuminate the path to a better tomorrow.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
