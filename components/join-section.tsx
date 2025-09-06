"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

const steps = [
  {
    title: "Personal Information",
    fields: ["name", "email", "phone"],
  },
  {
    title: "Interests & Availability",
    fields: ["interests", "availability", "experience"],
  },
  {
    title: "Commitment & Goals",
    fields: ["commitment", "goals", "skills"],
  },
]

const interests = [
  "Community Service",
  "Leadership Development",
  "Environmental Projects",
  "Education Initiatives",
  "Health & Wellness",
  "International Service",
  "Youth Development",
  "Professional Development",
]

const availability = [
  "Weekends Only",
  "Weekday Evenings",
  "Flexible Schedule",
  "Monthly Commitment",
  "Weekly Commitment",
  "Project-Based",
]

export default function JoinSection() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interests: [] as string[],
    availability: "",
    experience: "",
    commitment: "",
    goals: "",
    skills: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [assignedHouse, setAssignedHouse] = useState("")

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleInterestToggle = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }))
  }

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    // Simulate sorting process
    const houses = ["Gryffindor Service", "Ravenclaw Innovation", "Hufflepuff Community", "Slytherin Leadership"]
    const randomHouse = houses[Math.floor(Math.random() * houses.length)]
    setAssignedHouse(randomHouse)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <section id="join" className="py-24 px-6 bg-secondary/20">
        <div className="max-w-2xl mx-auto text-center">
          <div className="glass sharp p-12 glow-gold">
            <div className="w-24 h-24 bg-primary sharp mx-auto mb-8 flex items-center justify-center">
              <span className="text-4xl">🏆</span>
            </div>
            <h2 className="font-serif text-3xl font-bold text-foreground mb-4">Welcome to the Club!</h2>
            <p className="text-xl text-primary mb-6">
              You've been sorted into: <strong>{assignedHouse}</strong>
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Your application has been received and you'll hear from us within 48 hours. Get ready to embark on an
              extraordinary journey of service and leadership!
            </p>
            <Button
              className="sharp bg-primary text-primary-foreground hover:bg-primary/90 glow-gold"
              onClick={() => {
                setIsSubmitted(false)
                setCurrentStep(0)
                setFormData({
                  name: "",
                  email: "",
                  phone: "",
                  interests: [],
                  availability: "",
                  experience: "",
                  commitment: "",
                  goals: "",
                  skills: "",
                })
              }}
            >
              Submit Another Application
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="join" className="py-24 px-6 bg-secondary/20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            The <span className="text-primary">Sorting Hat</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Begin your journey with us. Let the Sorting Hat determine where your talents and passions align best within
            our club.
          </p>
        </div>

        <div className="glass sharp p-8 glow-gold">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-serif text-2xl font-bold text-foreground">{steps[currentStep].title}</h3>
            <div className="flex space-x-2">
              {steps.map((_, index) => (
                <div key={index} className={`w-3 h-3 sharp ${index <= currentStep ? "bg-primary" : "bg-muted"}`} />
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {currentStep === 0 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                  <input
                    type="text"
                    className="w-full p-3 bg-input border border-primary/35 sharp text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                  <input
                    type="email"
                    className="w-full p-3 bg-input border border-primary/35 sharp text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full p-3 bg-input border border-primary/35 sharp text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                  />
                </div>
              </>
            )}

            {currentStep === 1 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-4">
                    Areas of Interest (Select all that apply)
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {interests.map((interest) => (
                      <button
                        key={interest}
                        type="button"
                        className={`p-3 sharp border text-sm transition-all duration-200 ${
                          formData.interests.includes(interest)
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-transparent text-foreground border-primary/35 hover:border-primary"
                        }`}
                        onClick={() => handleInterestToggle(interest)}
                      >
                        {interest}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Availability</label>
                  <select
                    className="w-full p-3 bg-input border border-primary/35 sharp text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    value={formData.availability}
                    onChange={(e) => handleInputChange("availability", e.target.value)}
                  >
                    <option value="">Select your availability</option>
                    {availability.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Previous Experience</label>
                  <textarea
                    className="w-full p-3 bg-input border border-primary/35 sharp text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary h-24 resize-none"
                    placeholder="Tell us about your previous volunteer or leadership experience"
                    value={formData.experience}
                    onChange={(e) => handleInputChange("experience", e.target.value)}
                  />
                </div>
              </>
            )}

            {currentStep === 2 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Commitment Level</label>
                  <textarea
                    className="w-full p-3 bg-input border border-primary/35 sharp text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary h-24 resize-none"
                    placeholder="Describe your commitment level and what you hope to contribute"
                    value={formData.commitment}
                    onChange={(e) => handleInputChange("commitment", e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Goals & Aspirations</label>
                  <textarea
                    className="w-full p-3 bg-input border border-primary/35 sharp text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary h-24 resize-none"
                    placeholder="What do you hope to achieve through Rotaract?"
                    value={formData.goals}
                    onChange={(e) => handleInputChange("goals", e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Special Skills</label>
                  <textarea
                    className="w-full p-3 bg-input border border-primary/35 sharp text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary h-24 resize-none"
                    placeholder="Any special skills or talents you'd like to share?"
                    value={formData.skills}
                    onChange={(e) => handleInputChange("skills", e.target.value)}
                  />
                </div>
              </>
            )}
          </div>

          <div className="flex justify-between mt-8">
            <Button
              variant="outline"
              className="sharp border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              onClick={handlePrevious}
              disabled={currentStep === 0}
            >
              Previous
            </Button>

            {currentStep === steps.length - 1 ? (
              <Button
                className="sharp bg-primary text-primary-foreground hover:bg-primary/90 glow-gold"
                onClick={handleSubmit}
              >
                Submit Application
              </Button>
            ) : (
              <Button
                className="sharp bg-primary text-primary-foreground hover:bg-primary/90 glow-gold"
                onClick={handleNext}
              >
                Next Step
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
