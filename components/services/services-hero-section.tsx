"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Home, Palette, Lightbulb } from "lucide-react"
import Image from "next/image"

export function ServicesHeroSection() {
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
    <section
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-gradient-to-br from-purple-50 to-white overflow-hidden"
    >

<Image
  src="/lamp-icon.jpg"
  alt="lamp"
  width={250}
  height={250}
  className="absolute top-10 right-10 opacity-10 pointer-events-none animate-bounce-slow z-0"
/>

      {/* Background Elements */}
     
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className={`space-y-6 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Our <span className="text-purple-600">Interior Design</span> Services
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Transform your space with our comprehensive interior design services. From concept to completion, we
              create beautiful, functional spaces that reflect your unique style and personality.
            </p>
          </div>

          {/* Service Icons */}
          <div
            className={`flex justify-center items-center gap-8 mt-12 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.3s" }}
          >
            <div className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
      <Image
         src="/icon2.png"
         alt="sofa"
         width={250}
         height={250}
         className="absolute top-5 left-0.5 opacity-10 pointer-events-none animate-float z-0"
       />
 
       {/* Lamp icon (bottom right) */}
       <Image
   src="/icon11.png"
   alt="lamp"
   width={250}
   height={250}
   className="absolute top-5 right-0.5 opacity-10 pointer-events-none animate-bounce-slow z-0"
 />

              <Home className="h-8 w-8 text-purple-600" />
              <span className="text-sm font-medium text-gray-700">Residential</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <Palette className="h-8 w-8 text-purple-600" />
              <span className="text-sm font-medium text-gray-700">Commercial</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <Lightbulb className="h-8 w-8 text-purple-600" />
              <span className="text-sm font-medium text-gray-700">Consultation</span>
            </div>
          </div>

          {/* CTA Button */}
          <div className={`mt-12 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: "0.6s" }}>
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 text-lg group">
              Get Free Consultation
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
