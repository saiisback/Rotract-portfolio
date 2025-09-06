import Navbar from "@/components/navbar"
import ProjectsSection from "@/components/projects-section"
import Footer from "@/components/footer"

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20">
        <ProjectsSection />
      </div>
      <Footer />
    </main>
  )
}
