"use client"

import { useEffect, useRef, useState } from "react"
import { MessageCircle, Handshake, BarChart3, Settings, Home } from "lucide-react"
import Image from "next/image"

const workSteps = [
  {
    icon: MessageCircle,
    title: "Consult Us",
    description: "Consult us to turn your vision into reality with bespoke interior design services.",
  },
  {
    icon: Handshake,
    title: "Deal Closure",
    description: "Experience a hassle-free deal closure with our professional guidance and expertise.",
  },
  {
    icon: BarChart3,
    title: "Work Analysis",
    description:
      "Engage us for a meticulous work analysis to ensure your projects are on track and objectives are met.",
  },
  {
    icon: Settings,
    title: "Execution",
    description:
      "Count on our expertise to manage the execution of your work from start to finish with precision and expertise.",
  },
  {
    icon: Home,
    title: "Handover",
    description: "Enjoy a stress-free handover process with our dedicated support and commitment to excellence.",
  },
]

export function HowWeWorkSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [animatedSteps, setAnimatedSteps] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Animate steps one by one
          workSteps.forEach((_, index) => {
            setTimeout(() => {
              setAnimatedSteps((prev) => [...prev, index])
            }, index * 1000)
          })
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
      {/* Sofa icon (top left) */}
               <Image
                 src="/icon3.png"
                 alt="sofa"
                 width={250}
                 height={250}
                 className="absolute top-10 left-10 opacity-10 pointer-events-none animate-float z-0"
               />
         
               {/* Lamp icon (bottom right) */}
               <Image
           src="/icon8.png"
           alt="lamp"
           width={250}
           height={250}
           className="absolute top-10 right-10 opacity-10 pointer-events-none animate-bounce-slow z-0"
         />
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            <span className="text-purple-600">How We</span> Work
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            "Discover our thoughtful approach, where we prioritize understanding your needs, crafting creative
            solutions, and delivering results with precision and care."
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-purple-200 hidden lg:block" />

          <div className="space-y-12">
            {workSteps.map((step, index) => (
              <div
                key={step.title}
                className={`flex flex-col lg:flex-row items-center gap-8 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div
                  className={`flex-1 ${
                    animatedSteps.includes(index) ? "animate-slide-in-left" : "opacity-0"
                  } ${index % 2 === 0 ? "lg:text-right" : "lg:text-left"}`}
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed max-w-md">{step.description}</p>
                </div>

                {/* Icon */}
                <div
                  className={`relative z-10 ${animatedSteps.includes(index) ? "animate-scale-in" : "opacity-0"}`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="bg-purple-600 p-6 rounded-full shadow-lg">
                    <step.icon className="h-8 w-8 text-white" />
                  </div>
                </div>

                {/* Spacer for alignment */}
                <div className="flex-1 hidden lg:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
