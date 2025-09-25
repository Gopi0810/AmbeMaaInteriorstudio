"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { MessageSquare, PenTool, Palette, Hammer, CheckCircle } from "lucide-react"
import Image from "next/image"
const processSteps = [
  {
    icon: MessageSquare,
    title: "Initial Consultation",
    description: "We start with a detailed consultation to understand your vision, requirements, budget, and timeline.",
    duration: "1-2 hours",
  },
  {
    icon: PenTool,
    title: "Design Planning",
    description:
      "Our team creates detailed floor plans, 3D visualizations, and design concepts tailored to your space.",
    duration: "1-2 weeks",
  },
  {
    icon: Palette,
    title: "Material Selection",
    description:
      "Choose from our curated selection of materials, colors, furniture, and accessories that match your style.",
    duration: "3-5 days",
  },
  {
    icon: Hammer,
    title: "Implementation",
    description:
      "Our skilled craftsmen and contractors bring your design to life with precision and attention to detail.",
    duration: "2-8 weeks",
  },
  {
    icon: CheckCircle,
    title: "Final Walkthrough",
    description:
      "We conduct a final inspection and walkthrough to ensure everything meets our high standards and your expectations.",
    duration: "1 day",
  },
]

export function ServiceProcessSection() {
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
  src="/icon9.png"
  alt="sofa"
  width={250}
  height={250}
  className="absolute top-10 left-10 opacity-10 pointer-events-none animate-float z-0"
/>

<Image
  src="/icon4.png"
  alt="lamp"
  width={250}
  height={250}
  className="absolute top-10 right-10 opacity-10 pointer-events-none animate-bounce-slow z-0"
/>

      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Our <span className="text-purple-600">Design Process</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We follow a systematic approach to ensure your interior design project is completed on time, within budget,
            and exceeds your expectations.
          </p>
        </div>

        {/* Process Steps */}
        <div className="max-w-4xl mx-auto">
          {processSteps.map((step, index) => {
            const IconComponent = step.icon
            const isLast = index === processSteps.length - 1

            return (
              <div key={step.title} className="relative">
                {/* Connecting Line */}
                {!isLast && <div className="absolute left-6 top-16 w-0.5 h-20 bg-purple-200 hidden md:block"></div>}

                <Card
                  className={`mb-8 border-0 shadow-lg hover:shadow-xl transition-all duration-300 ${
                    isVisible ? "animate-fade-in-up" : "opacity-0"
                  }`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <CardContent className="p-8">
                    <div className="flex flex-col md:flex-row items-start gap-6">
                      {/* Icon */}
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
                          <IconComponent className="h-6 w-6 text-white" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 space-y-3">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                          <h3 className="text-2xl font-bold text-gray-900">
                            {index + 1}. {step.title}
                          </h3>
                          <span className="text-sm font-medium text-purple-600 bg-purple-100 px-3 py-1 rounded-full w-fit">
                            {step.duration}
                          </span>
                        </div>
                        <p className="text-gray-600 leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
