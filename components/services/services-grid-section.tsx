"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Home, Building2, Sofa, ChefHat, Bed, Bath, Palette, Lightbulb, ArrowRight } from "lucide-react"
import Image from "next/image"
const services = [
  {
    icon: Home,
    title: "Complete Home Interior",
    description:
      "Transform your entire home with our comprehensive interior design solutions. From living rooms to bedrooms, we create cohesive, beautiful spaces.",
    features: ["Space Planning", "Color Consultation", "Furniture Selection", "Lighting Design"],
    image: "/modern-luxury-interior-design-living-room.jpg",
  },
  {
    icon: Building2,
    title: "Commercial Interior",
    description:
      "Professional commercial interior design for offices, restaurants, retail spaces, and hospitality venues that enhance your business image.",
    features: ["Brand Integration", "Functional Layout", "Employee Comfort", "Customer Experience"],
    image: "/commercial.jpg",
  },
  {
    icon: Sofa,
    title: "Living Room Design",
    description:
      "Create the perfect living space for relaxation and entertainment with our specialized living room design services.",
    features: ["Seating Arrangement", "Entertainment Setup", "Storage Solutions", "Ambient Lighting"],
    image: "/living-room.jpg",
  },
  {
    icon: ChefHat,
    title: "Modular Kitchen",
    description:
      "Design functional and stylish modular kitchens that combine efficiency with aesthetic appeal for the heart of your home.",
    features: ["Custom Cabinets", "Appliance Integration", "Storage Optimization", "Work Triangle"],
    image: "/modern-modular-kitchen-furniture.jpg",
  },
  {
    icon: Bed,
    title: "Bedroom Interior",
    description:
      "Create peaceful, comfortable bedroom retreats with our personalized bedroom interior design services.",
    features: ["Sleep Optimization", "Storage Solutions", "Personal Style", "Lighting Control"],
    image: "/badroom2.jpg",
  },
  {
    icon: Bath,
    title: "Bathroom Design",
    description:
      "Transform your bathroom into a spa-like sanctuary with our modern bathroom design and renovation services.",
    features: ["Space Efficiency", "Modern Fixtures", "Storage Solutions", "Luxury Finishes"],
    image: "/bathroom2.jpg",
  },
  {
    icon: Palette,
    title: "Color Consultation",
    description:
      "Expert color consultation services to help you choose the perfect color palette for your space and style.",
    features: ["Color Psychology", "Trend Analysis", "Personal Preference", "Lighting Consideration"],
    image: "/color.jpg",
  },
  {
    icon: Lightbulb,
    title: "Lighting Design",
    description:
      "Professional lighting design services to create the perfect ambiance and functionality for every room.",
    features: ["Natural Light", "Task Lighting", "Ambient Lighting", "Smart Controls"],
    image: "/lighting.jpg",
  },
]

export function ServicesGridSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Our <span className="text-purple-600">Design Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer a comprehensive range of interior design services to transform your space into something
            extraordinary.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <Card
                key={service.title}
                className={`group hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden ${
                  isVisible ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center text-sm text-gray-500">
                        <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full group-hover:bg-purple-600 group-hover:text-white transition-colors bg-transparent"
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
