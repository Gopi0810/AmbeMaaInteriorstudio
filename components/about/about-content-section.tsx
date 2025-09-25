"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Home, Utensils, Shirt, Sofa } from "lucide-react"

const services = [
  {
    icon: Home,
    title: "Interior, Furniture, designing",
  },
  {
    icon: Utensils,
    title: "Kitchen Design",
  },
  {
    icon: Shirt,
    title: "Wardrobe Solutions",
  },
  {
    icon: Sofa,
    title: "Living Spaces",
  },
]

export function AboutContentSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      
      <div className="container mx-auto px-4">
        {/* Services Icons */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          {services.map((service, index) => (
            <div
              key={service.title}
              className="flex flex-col items-center text-center space-y-4"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-purple-100 p-6 rounded-2xl">
                <service.icon className="h-12 w-12 text-purple-600" />
              </div>
              <h3 className="text-sm font-medium text-gray-700">{service.title}</h3>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Interior, Furniture, designing</h2>
          <h3 className="text-2xl lg:text-3xl font-bold text-purple-600 mb-8">Modern, Elegant, Sophisticated</h3>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            We pride ourselves on our ability to blend style with practicality, offering interior designs that elevate
            everyday living. Every project is a reflection of our commitment to quality craftsmanship and personalized
            service, ensuring spaces that inspire and delight.
          </p>
        </div>

        {/* Featured Image */}
        <div className={`relative ${isVisible ? "animate-scale-in" : "opacity-0"}`}>
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/sowcase.jpg"
              alt="Modern Interior Design Showcase"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
