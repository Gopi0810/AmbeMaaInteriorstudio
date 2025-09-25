"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Home, Building2, Users, Award, Clock, Star } from "lucide-react"
import Image from "next/image"

const stats = [
  {
    icon: Home,
    number: "500+",
    label: "Residential Projects",
    description: "Beautiful homes transformed",
  },
  {
    icon: Building2,
    number: "150+",
    label: "Commercial Projects",
    description: "Professional spaces designed",
  },
  {
    icon: Users,
    number: "1000+",
    label: "Happy Clients",
    description: "Satisfied customers worldwide",
  },
  {
    icon: Award,
    number: "15+",
    label: "Design Awards",
    description: "Recognition for excellence",
  },
  {
    icon: Clock,
    number: "10+",
    label: "Years Experience",
    description: "Decade of expertise",
  },
  {
    icon: Star,
    number: "4.9/5",
    label: "Client Rating",
    description: "Average customer satisfaction",
  },
]

export function ProjectsStatsSection() {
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
    <section ref={sectionRef} className="relative py-20 bg-white overflow-hidden">


<Image
  src="/icon1.png"
  alt="lamp"
  width={150}
  height={150}
  className="absolute top-10 right-10 opacity-10 pointer-events-none animate-bounce-slow z-0"
/>

      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Our <span className="text-purple-600">Achievements</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Numbers that speak for our commitment to excellence and client satisfaction in interior design.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <Card
                key={stat.label}
                className={`group hover:shadow-xl transition-all duration-300 border-0 shadow-lg text-center ${
                  isVisible ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8 space-y-4">
                  <div className="flex justify-center">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center group-hover:bg-purple-600 transition-colors">
                      <IconComponent className="h-8 w-8 text-purple-600 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</h3>
                    <h4 className="text-xl font-semibold text-purple-600 mb-2">{stat.label}</h4>
                    <p className="text-gray-600">{stat.description}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
