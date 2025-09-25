"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Eye, Award, Users } from "lucide-react"
import Image from "next/image"

export function ProjectsHeroSection() {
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
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-20 h-20 bg-purple-200 rounded-full opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-300 rounded-full opacity-20 animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-purple-400 rounded-full opacity-10 animate-pulse"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className={`space-y-6 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Our <span className="text-purple-600">Design Portfolio</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Explore our collection of stunning interior design projects. Each space tells a unique story of
              transformation, creativity, and exceptional craftsmanship.
            </p>
          </div>

          {/* Stats */}
          <div
            className={`grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.3s" }}
          >
            <div className="flex flex-col items-center gap-2 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <Eye className="h-8 w-8 text-purple-600" />
              <span className="text-3xl font-bold text-gray-900">500+</span>
              <span className="text-sm font-medium text-gray-600">Projects Completed</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <Award className="h-8 w-8 text-purple-600" />
              <span className="text-3xl font-bold text-gray-900">15+</span>
              <span className="text-sm font-medium text-gray-600">Awards Won</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <Users className="h-8 w-8 text-purple-600" />
              <span className="text-3xl font-bold text-gray-900">1000+</span>
              <span className="text-sm font-medium text-gray-600">Happy Clients</span>
            </div>
          </div>

          {/* CTA Button */}
          <div className={`mt-12 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: "0.6s" }}>
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 text-lg group">
              Start Your Project
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
