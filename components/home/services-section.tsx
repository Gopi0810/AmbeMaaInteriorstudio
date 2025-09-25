"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Wrench } from "lucide-react"

const services = [
  {
    title: "Modular Furniture",
    description: "Versatile, customizable furniture designed to adapt to any space and style.",
    image: "/modern-modular-kitchen-furniture.jpg",
  },
  {
    title: "Corporate Interior",
    description: "Professional, innovative interior designs tailored to enhance workplace efficiency and aesthetics.",
    image: "/modern-corporate-office-interior-design.jpg",
  },
  {
    title: "Custom Made Furniture",
    description: "Uniquely crafted furniture designed to fit your exact needs and style preferences.",
    image: "/customer.jpg",
  },
]

export function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-20 bg-gray-50 overflow-hidden">
      {/* Sofa icon (top left) */}
      <Image
        src="/sofa-icon.jpg"
        alt="sofa"
        width={250}
        height={250}
        className="absolute top-10 left-10 opacity-10 pointer-events-none animate-float z-0"
      />

      {/* Lamp icon (bottom right) */}
      <Image
  src="/lamp-icon.jpg"
  alt="lamp"
  width={250}
  height={250}
  className="absolute top-10 right-10 opacity-10 pointer-events-none animate-bounce-slow z-0"
/>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Services <span className="text-purple-600">Offered</span>
          </h1>
          <Button
            asChild
            variant="outline"
            className="mt-4 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white bg-transparent"
          >
            <Link href="/services" className="flex items-center space-x-2">
              <span>View More</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Subtext */}
        <div className="text-center mb-12 relative">
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            "Transform your space with our expert touch – offering bespoke interior design services to elevate your surroundings."
          </p>
      
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className={`group hover:shadow-xl transition-all duration-300 border-0 shadow-lg ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardContent className="p-0">
                <div className="relative h-64 overflow-hidden rounded-t-lg">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-xl font-bold text-white">{service.title}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
