import Navbar from "@/components/navbar"
import EventsSection from "@/components/events-section"
import Footer from "@/components/footer"

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20">
        <EventsSection />
      </div>
      <Footer />
    </main>
  )
}
