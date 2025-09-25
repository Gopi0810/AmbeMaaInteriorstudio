"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const galleryImages = [
  {
    src: "/pic1.jpg",
    alt: "Elegant Living Room",
  },
  {
    src: "/pic2.jpg",
    alt: "Modern Interior Showcase",
  },
  {
    src: "/pic3.jpg",
    alt: "Contemporary Living Room",
  },
  {
    src: "/pic4.jpg",
    alt: "Modern Kitchen Design",
  },
  {
    src: "/pic5.jpg",
    alt: "Luxury Bedroom Interior",
  },
  {
    src: "/pic6.jpg",
    alt: "Stylish Home Interior",
  },
]

export function GallerySection() {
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
    <section ref={sectionRef} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            <span className="text-purple-600">Here's Our</span> Gallery
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            "Discover our thoughtful approach, where we prioritize understanding your needs, crafting creative
            solutions, and delivering results with precision and care."
          </p>
        </div>

        {/* Gallery Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="relative h-80 overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Button asChild size="lg" className="bg-purple-600 hover:bg-purple-700 text-white">
            <Link href="/projects" className="flex items-center space-x-2">
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
