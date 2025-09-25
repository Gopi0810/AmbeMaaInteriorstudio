"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export function NetworkSection() {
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

            <Image
              src="/icon8.png"
              alt="sofa"
              width={250}
              height={250}
              className="absolute top-10 left-10 opacity-10 pointer-events-none animate-float z-0"
            />
      
            {/* Lamp icon (bottom right) */}
            <Image
        src="/icon6.png"
        alt="lamp"
        width={250}
        height={250}
        className="absolute top-10 right-10 opacity-10 pointer-events-none animate-bounce-slow z-0"
      />
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            <span className="text-purple-600">Our</span> Network
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            "Explore our expansive network, spanning across cities and countries, where we've cultivated collaborations
            with diverse talents and clientele, bringing our design vision to life on a global scale."
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className={`space-y-6 ${isVisible ? "animate-slide-in-left" : "opacity-0"}`}>
            <h2 className="text-3xl font-bold text-gray-900">Connecting Ideas</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We believe in the power of collaboration and innovative thinking. Our approach brings together diverse
              perspectives to create solutions that resonate with people.
            </p>
          </div>

          <div className={`relative ${isVisible ? "animate-slide-in-right" : "opacity-0"}`}>
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <Image src="/map.png" alt="Our Network Across India" fill className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
