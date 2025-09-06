import Navbar from "@/components/navbar"
import GallerySection from "@/components/gallery-section"
import Footer from "@/components/footer"

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20">
        <GallerySection />
      </div>
      <Footer />
    </main>
  )
}
