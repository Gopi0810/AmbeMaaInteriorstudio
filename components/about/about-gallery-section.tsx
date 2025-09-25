"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

const galleryImages = [
  {
    src: "/badroom.jpg",
    alt: "Modern Bedroom Design",
    className: "col-span-2 row-span-2",
  },
  {
    src: "/kitchen.jpg",
    alt: "Contemporary Kitchen",
    className: "col-span-1 row-span-1",
  },
  {
    src: "/bathroom.jpg",
    alt: "Luxury Bathroom",
    className: "col-span-1 row-span-1",
  },
  {
    src: "/dining.jpg",
    alt: "Elegant Dining Room",
    className: "col-span-1 row-span-2",
  },
  {
    src: "/gallary6.jpg",
    alt: "Elegant Dining Room",
    className: "col-span-1 row-span-2",
  },
  {
    src: "/office (2).jpg",
    alt: "Modern Office Interior",
    className: "col-span-2 row-span-1",
  },
]

export function AboutGallerySection() {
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
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Gallery Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 h-[800px] ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group ${image.className}`}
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

        {/* Caption */}
        <div className={`text-center mt-12 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <p className="text-lg text-gray-600 italic">- Elevating Living Elegance -</p>
        </div>
      </div>
    </section>
  )
}
