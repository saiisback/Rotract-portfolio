"use client"

import { useState } from "react"

const galleryImages = [
  {
    id: 1,
    src: "/placeholder.svg?height=400&width=600",
    alt: "Community Service Event",
    category: "Service",
  },
  {
    id: 2,
    src: "/placeholder.svg?height=400&width=600",
    alt: "Leadership Conference",
    category: "Leadership",
  },
  {
    id: 3,
    src: "/placeholder.svg?height=400&width=600",
    alt: "Environmental Project",
    category: "Environment",
  },
  {
    id: 4,
    src: "/placeholder.svg?height=400&width=600",
    alt: "Education Initiative",
    category: "Education",
  },
  {
    id: 5,
    src: "/placeholder.svg?height=400&width=600",
    alt: "Annual Gala",
    category: "Events",
  },
  {
    id: 6,
    src: "/placeholder.svg?height=400&width=600",
    alt: "International Conference",
    category: "International",
  },
  {
    id: 7,
    src: "/placeholder.svg?height=400&width=600",
    alt: "Health Camp",
    category: "Health",
  },
  {
    id: 8,
    src: "/placeholder.svg?height=400&width=600",
    alt: "Youth Mentorship",
    category: "Youth",
  },
  {
    id: 9,
    src: "/placeholder.svg?height=400&width=600",
    alt: "Fundraising Event",
    category: "Fundraising",
  },
  {
    id: 10,
    src: "/placeholder.svg?height=400&width=600",
    alt: "Team Building",
    category: "Fellowship",
  },
  {
    id: 11,
    src: "/placeholder.svg?height=400&width=600",
    alt: "Disaster Relief",
    category: "Relief",
  },
  {
    id: 12,
    src: "/placeholder.svg?height=400&width=600",
    alt: "Cultural Exchange",
    category: "Culture",
  },
]

const categories = ["All", "Service", "Leadership", "Environment", "Education", "Events", "International"]

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedImage, setSelectedImage] = useState<(typeof galleryImages)[0] | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const filteredImages =
    activeCategory === "All" ? galleryImages : galleryImages.filter((image) => image.category === activeCategory)

  const openLightbox = (image: (typeof galleryImages)[0]) => {
    setSelectedImage(image)
    setCurrentIndex(filteredImages.findIndex((img) => img.id === image.id))
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const navigateImage = (direction: "prev" | "next") => {
    const newIndex =
      direction === "next"
        ? (currentIndex + 1) % filteredImages.length
        : (currentIndex - 1 + filteredImages.length) % filteredImages.length

    setCurrentIndex(newIndex)
    setSelectedImage(filteredImages[newIndex])
  }

  return (
    <section id="gallery" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            The Mirror of <span className="text-primary">Erised</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Witness the magic of our journey through captured moments of service, leadership, and community
            transformation.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className="group cursor-pointer overflow-hidden sharp glass glow-gold transition-all duration-500 hover:scale-105"
              onClick={() => openLightbox(image)}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-primary/80 sharp mx-auto mb-2 flex items-center justify-center">
                      <span className="text-primary-foreground text-xl">🔍</span>
                    </div>
                    <p className="text-white text-sm font-medium">{image.alt}</p>
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-primary/80 text-primary-foreground text-xs font-semibold sharp">
                    {image.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedImage && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl w-full">
              <button
                className="absolute top-4 right-4 z-10 w-12 h-12 bg-primary/80 sharp text-primary-foreground hover:bg-primary transition-colors duration-200"
                onClick={closeLightbox}
              >
                ✕
              </button>

              <button
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-primary/80 sharp text-primary-foreground hover:bg-primary transition-colors duration-200"
                onClick={() => navigateImage("prev")}
              >
                ←
              </button>

              <button
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-primary/80 sharp text-primary-foreground hover:bg-primary transition-colors duration-200"
                onClick={() => navigateImage("next")}
              >
                →
              </button>

              <div className="glass sharp overflow-hidden glow-gold">
                <img
                  src={selectedImage.src || "/placeholder.svg"}
                  alt={selectedImage.alt}
                  className="w-full max-h-[70vh] object-contain"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl font-bold text-foreground">{selectedImage.alt}</h3>
                    <span className="px-3 py-1 bg-primary/20 text-primary text-sm font-semibold sharp">
                      {selectedImage.category}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm mt-2">
                    {currentIndex + 1} of {filteredImages.length}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
