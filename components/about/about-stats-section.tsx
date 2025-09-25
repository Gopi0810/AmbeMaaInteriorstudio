"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export function AboutStatsSection() {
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
    <section ref={sectionRef} className="relative py-20 bg-white overflow-hidden">
   
   
         {/* Lamp icon (bottom right) */}
         <Image
     src="/icon1.png"
     alt="lamp"
     width={250}
     height={250}
     className="absolute top-10 right-10 opacity-10 pointer-events-none animate-bounce-slow z-0"
   />
      <div className="container mx-auto px-4">
        <div className={`text-center space-y-8 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          {/* Main Heading */}
          <div className="space-y-4">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Our company embraces</h2>
            <h2 className="text-3xl lg:text-4xl font-bold text-purple-600">simplistic elegance</h2>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">with interior designs</h2>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">that emphasize</h2>
            <h2 className="text-3xl lg:text-4xl font-bold text-purple-600">minimalism and tranquility.</h2>
          </div>

          {/* Quote */}
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-600 leading-relaxed italic">
              "At the intersection of imaginative design and practical functionality, we create spaces that inspire and
              enhance your everyday life, merging aesthetics with utility seamlessly."
            </p>
          </div>
          

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto pt-8">
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-purple-600 mb-2">{"> 300"}</div>
              <div className="text-lg text-gray-700">projects accomplished</div>
            </div>
            
            <div className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-purple-600 mb-2">20+</div>
              <div className="text-lg text-gray-700">cities</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
