"use client"

import { useEffect, useRef, useState } from "react"
import { Accessibility, Tag, Award, Users, MessageSquare, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

const values = [
  {
    icon: Accessibility,
    title: "Accessibility",
    description: "Ensure that your designs and services consider accessibility for individuals with disabilities.",
  },
  {
    icon: Tag,
    title: "Transparent Pricing",
    description: "Clearly communicate your pricing strategy and ensure fairness.",
  },
  {
    icon: Award,
    title: "Quality and Durability",
    description: "Emphasize the durability and longevity of your products, discouraging a disposable mentality.",
  },
  {
    icon: Users,
    title: "Inclusivity and Diversity",
    description:
      "Promote inclusivity in your designs, showcasing a range that caters to diverse tastes and preferences.",
  },
  {
    icon: MessageSquare,
    title: "Customer Feedback",
    description: "Encourage customer feedback and demonstrate a commitment to continuous improvement.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Improvement",
    description: "Express a commitment to ongoing improvement in serving our clients.",
  },
]

export function ValuesSection() {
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
  alt="lamp"
  width={250}
  height={250}
  className="absolute top-10 right-10 opacity-10 pointer-events-none animate-bounce-slow z-0"
/>

      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            <span className="text-purple-600">Our</span> Words
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            "We uphold our commitments with unwavering dedication, ensuring that every promise is not just met but
            exceeded, guided by a steadfast commitment to ethical practices."
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <Card
              key={value.title}
              className={`group hover:shadow-xl transition-all duration-300 border-0 shadow-lg ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8 text-center space-y-4">
                <div className="bg-purple-100 p-4 rounded-full w-fit mx-auto group-hover:bg-purple-200 transition-colors duration-300">
                  <value.icon className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
