"use client"

import { useState } from "react"

const projects = [
  {
    id: 1,
    title: "Digital Literacy Initiative",
    category: "Education",
    impact: "500+ Beneficiaries",
    status: "Ongoing",
    description: "Empowering elderly community members with essential digital skills for modern life navigation.",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    id: 2,
    title: "Clean Water Access",
    category: "Environment",
    impact: "10 Villages",
    status: "Completed",
    description: "Installing sustainable water filtration systems in rural communities lacking clean water access.",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    id: 3,
    title: "Youth Leadership Academy",
    category: "Leadership",
    impact: "200+ Youth Leaders",
    status: "Ongoing",
    description: "Comprehensive leadership development program for emerging young leaders in our community.",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    id: 4,
    title: "Mental Health Awareness",
    category: "Health",
    impact: "1000+ Reached",
    status: "Completed",
    description: "Community-wide mental health awareness campaign with free counseling sessions.",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    id: 5,
    title: "Sustainable Agriculture",
    category: "Environment",
    impact: "50 Farmers",
    status: "Ongoing",
    description: "Training local farmers in sustainable agricultural practices and organic farming methods.",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    id: 6,
    title: "Educational Scholarships",
    category: "Education",
    impact: "100 Students",
    status: "Annual",
    description: "Providing educational scholarships to deserving students from underprivileged backgrounds.",
    image: "/placeholder.svg?height=300&width=400",
  },
]

const projectCategories = ["All", "Education", "Environment", "Leadership", "Health"]

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const filteredProjects =
    activeCategory === "All" ? projects : projects.filter((project) => project.category === activeCategory)

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            The Room of <span className="text-primary">Requirement</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Discover our impactful projects that transform communities and create lasting change across various domains.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {projectCategories.map((category) => (
            <button
              key={category}
              className={`px-6 py-3 sharp border transition-all duration-300 ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground border-primary glow-gold"
                  : "bg-transparent text-primary border-primary hover:bg-primary hover:text-primary-foreground"
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="glass sharp overflow-hidden glow-gold transition-all duration-500 hover:scale-105 group cursor-pointer"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 transition-opacity duration-300 group-hover:bg-black/20"></div>
                <div className="absolute top-4 right-4">
                  <span
                    className={`px-3 py-1 text-xs font-semibold sharp ${
                      project.status === "Completed"
                        ? "bg-green-600 text-white"
                        : project.status === "Ongoing"
                          ? "bg-primary text-primary-foreground"
                          : "bg-blue-600 text-white"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-primary text-sm font-semibold px-3 py-1 bg-primary/20 sharp">
                    {project.category}
                  </span>
                  <span className="text-xs text-muted-foreground font-medium">{project.impact}</span>
                </div>

                <h3 className="font-serif text-xl font-bold text-foreground mb-3 text-balance">{project.title}</h3>

                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{project.description}</p>

                <div
                  className={`transition-all duration-300 ${
                    hoveredProject === project.id ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                >
                  <div className="flex gap-2">
                    <button className="flex-1 py-2 px-4 bg-primary text-primary-foreground sharp text-sm font-medium hover:bg-primary/90 transition-colors duration-200">
                      Learn More
                    </button>
                    <button className="py-2 px-4 border border-primary text-primary sharp text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-200">
                      Support
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
