"use client"

import { motion } from "framer-motion"
import { Crown, Star, Award, Shield, Users, User, Briefcase, Heart, Globe, BookOpen, HandHeart, RotateCcw, UserCheck, Edit3, DollarSign, GraduationCap, PenTool, Wrench, Users2, Target, Zap } from "lucide-react"
import { EvervaultCard, Icon } from "./ui/evervault-card"

const teamMembers = [
  {
    name: "Rtr. Rtn. Sunkara Prem Kumar Reddy",
    position: "Immediate Past President",
    image: "/placeholder-user.jpg",
    icon: Crown,
    social: {
      linkedin: "#",
      instagram: "#"
    }
  },
  {
    name: "Rtr.Abhinav.A.S",
    position: "Secretary - Administration",
    image: "/placeholder-user.jpg",
    icon: Shield,
    social: {
      linkedin: "#",
      instagram: "#"
    }
  },
  {
    name: "Rtr. Rushil Bhardwaj L",
    position: "Secretary - Operations",
    image: "/placeholder-user.jpg",
    icon: Briefcase,
    social: {
      linkedin: "#",
      instagram: "#"
    }
  },
  {
    name: "Rtr. Sai karthik Ketha",
    position: "Secretary - Technical Affairs",
    image: "/placeholder-user.jpg",
    icon: Wrench,
    social: {
      linkedin: "#",
      instagram: "#"
    }
  },
  {
    name: "Rtr.Suhas Kini",
    position: "President",
    image: "/placeholder-user.jpg",
    icon: Crown,
    social: {
      linkedin: "#",
      instagram: "#"
    }
  },
  {
    name: "Rtr. Keerthi A Gorey",
    position: "PR Director",
    image: "/placeholder-user.jpg",
    icon: Users,
    social: {
      linkedin: "#",
      instagram: "#"
    }
  },
  {
    name: "Rtr. Yogesh Prakash Ghorpade",
    position: "Treasurer",
    image: "/placeholder-user.jpg",
    icon: DollarSign,
    social: {
      linkedin: "#",
      instagram: "#"
    }
  },
  {
    name: "Vivek Trivedi",
    position: "Professional Development Director",
    image: "/placeholder-user.jpg",
    icon: GraduationCap,
    social: {
      linkedin: "#",
      instagram: "#"
    }
  },
  {
    name: "Rtr.Ananya Paramaguru",
    position: "PR Director",
    image: "/placeholder-user.jpg",
    icon: Users,
    social: {
      linkedin: "#",
      instagram: "#"
    }
  },
  {
    name: "Sai Lasya Kommineni",
    position: "Editorial Director",
    image: "/placeholder-user.jpg",
    icon: PenTool,
    social: {
      linkedin: "#",
      instagram: "#"
    }
  },
  {
    name: "Lekhana bhashyam",
    position: "Community Service Director",
    image: "/placeholder-user.jpg",
    icon: Heart,
    social: {
      linkedin: "#",
      instagram: "#"
    }
  },
  {
    name: "Samith Gururaj",
    position: "Rotary-Rotaract Co-ordination Director",
    image: "/placeholder-user.jpg",
    icon: RotateCcw,
    social: {
      linkedin: "#",
      instagram: "#"
    }
  },
  {
    name: "Chanti Vasavi",
    position: "Community Service Director for RY25-26",
    image: "/placeholder-user.jpg",
    icon: Heart,
    social: {
      linkedin: "#",
      instagram: "#"
    }
  },
  {
    name: "Anish venkatesh",
    position: "Interact - Rotaract Co-Ordination Director",
    image: "/placeholder-user.jpg",
    icon: Users2,
    social: {
      linkedin: "#",
      instagram: "#"
    }
  },
  {
    name: "Spurthy",
    position: "ISD",
    image: "/placeholder-user.jpg",
    icon: Target,
    social: {
      linkedin: "#",
      instagram: "#"
    }
  },
  {
    name: "Disha Jain",
    position: "NA",
    image: "/placeholder-user.jpg",
    icon: User,
    social: {
      linkedin: "#",
      instagram: "#"
    }
  },
  {
    name: "Rtr Harsha Abhiram Naidu",
    position: "International Service Director",
    image: "/placeholder-user.jpg",
    icon: Globe,
    social: {
      linkedin: "#",
      instagram: "#"
    }
  },
  {
    name: "Chandan Krishna Munegowda",
    position: "Member",
    image: "/placeholder-user.jpg",
    icon: User,
    social: {
      linkedin: "#",
      instagram: "#"
    }
  },
  {
    name: "Aishwarya Prabhakar",
    position: "Area of Focus Director",
    image: "/placeholder-user.jpg",
    icon: Zap,
    social: {
      linkedin: "#",
      instagram: "#"
    }
  }
]

export default function TeamSection() {
  return (
    <section className="py-32 px-4 relative overflow-hidden bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-6xl md:text-7xl font-serif text-white mb-6 tracking-wide">
            Meet the mind behind <span className="text-primary">Rotaract</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Our dedicated team of leaders and members who drive our mission forward
          </p>
        </motion.div>

        {/* Team Grid with Evervault Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="border border-yellow-400/30 flex flex-col items-start max-w-sm mx-auto p-4 relative h-[30rem] group hover:border-yellow-400/60 transition-all duration-300">
                <Icon className="absolute h-6 w-6 -top-3 -left-3 text-yellow-400" />
                <Icon className="absolute h-6 w-6 -bottom-3 -left-3 text-yellow-400" />
                <Icon className="absolute h-6 w-6 -top-3 -right-3 text-yellow-400" />
                <Icon className="absolute h-6 w-6 -bottom-3 -right-3 text-yellow-400" />

                {/* Member Image with circular frame */}
                <div className="relative w-full flex justify-center mb-6">
                  <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-yellow-400/40 group-hover:border-yellow-400/70 transition-all duration-300">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                    {/* Crack effect overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/20"></div>
                  </div>
                </div>

                {/* Member Info */}
                <div className="text-center w-full space-y-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-yellow-400 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-sm text-gray-300 group-hover:text-yellow-300 transition-colors">
                    {member.position}
                  </p>
                  
                  {/* Social Icons */}
                  <div className="flex justify-center space-x-4 mt-4">
                    <a
                      href={member.social.linkedin}
                      className="text-gray-400 hover:text-yellow-400 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                    <a
                      href={member.social.instagram}
                      className="text-gray-400 hover:text-yellow-400 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323c-.875.807-2.026 1.297-3.323 1.297zm7.718-1.297c-.875.807-2.026 1.297-3.323 1.297s-2.448-.49-3.323-1.297c-.807-.875-1.297-2.026-1.297-3.323s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-20"
        >
          <div className="border border-white/[0.2] p-12 max-w-4xl mx-auto relative">
            <h3 className="text-4xl font-serif text-white mb-6">Join Our Team</h3>
            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Be part of our mission to create positive change in the community
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-black px-12 py-4 text-lg font-medium hover:bg-gray-200 transition-all duration-300"
            >
              Become a Member
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
