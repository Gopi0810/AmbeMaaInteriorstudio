"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Lightbulb, Layout } from "lucide-react"

export function AboutSection() {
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
    <section id="about" ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 relative">
         
          <h2 className="text-3xl lg:text-4xl font-bold text-purple-600 mb-6">Design Passion Unleashed</h2>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">About us</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            "Embark on a journey through our innovative designs, where creativity knows no bounds and passion is the
            driving force of every project."
          </p>
          <div className="absolute bottom-0 right-1/4 transform translate-x-1/2 translate-y-4">
            <Layout className="h-10 w-10 text-purple-200" />
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className={`relative ${isVisible ? "animate-slide-in-left" : "opacity-0"}`}>
            <div className="relative">
              
              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
                <Image src="/interior-designer-working-on-modern-home-design.jpg" alt="Interior Design Process" fill className="object-cover" />
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className={`space-y-6 ${isVisible ? "animate-slide-in-right" : "opacity-0"}`}>
            <div className="prose prose-lg text-gray-700">
              <p className="leading-relaxed">
                At Ambe Maa Interior Studio, we bring years of industry experience to redefine interior design. Specializing in
                modular furniture, furnishings, and decor for both residential and commercial projects, we seamlessly
                blend functionality with aesthetic appeal.
              </p>
              <p className="leading-relaxed">
                Our commitment to excellence is reflected in every bespoke creation, where innovation meets timeless
                design. From conceptualization to execution, our team is dedicated to transforming spaces into
                personalized works of art that inspire and delight.
              </p>
              <p className="leading-relaxed">
                With a vision centered on impeccable craftsmanship, we aim to create environments that reflect our
                clients' unique personalities and needs, setting a new standard for exceptional interior design.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
