"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

export function AboutHeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-purple-50 to-white pt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className={`space-y-8 ${isVisible ? "animate-slide-in-left" : "opacity-0"}`}>
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900">About us</h1>
              <p className="text-xl lg:text-2xl text-purple-600 font-medium leading-relaxed">
                Discover Unmatched Sophistication, Where Elegance Knows No Bounds.
              </p>
            </div>

            <div className="prose prose-lg text-gray-700">
              <p className="leading-relaxed">
                Ambe Maa Interior Studio Decor revolutionizes interior design by seamlessly integrating cutting-edge technology
                with timeless craftsmanship. Specializing in sustainable materials and smart design solutions, Karni
                Interior Decor creates eco-friendly spaces that inspire and endure.
              </p>
              <p className="leading-relaxed">
                From personalized virtual reality previews to bespoke 3D-printed furniture, Ambe Maa Interior Studio Decor
                redefines the boundaries of interior design, delivering unparalleled luxury and sustainability.
              </p>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className={`relative ${isVisible ? "animate-slide-in-right" : "opacity-0"}`}>
            <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/about.jpg"
                alt="About Ambe Maa Interior Studio Design"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-purple-200 rounded-full"></div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-purple-300 rounded-full"></div>
              <div className="absolute top-1/2 -left-6 w-6 h-6 bg-purple-400 rounded-full"></div>
              <div className="absolute bottom-1/4 -right-6 w-10 h-10 bg-purple-100 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
