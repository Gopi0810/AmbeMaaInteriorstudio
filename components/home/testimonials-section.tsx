"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

const testimonials = [
  {
    name: "Rajesh Kumar",
    title: "Founder of Tech Solutions",
    content:
      "Exceeded expectations! The interior decor company flawlessly captured our vision, delivering a space that's both breathtaking and functional. Highly recommend! From initial consultation to final touches, the interior decor company exhibited professionalism and creativity, turning our home into a true reflection of our style. Exceptional service!",
  },
  {
    name: "Priya Sharma",
    title: "CEO of Creative Agency",
    content:
      "Exceeded expectations! The interior decor company flawlessly captured our vision, delivering a space that's both breathtaking and functional. Highly recommend! From initial consultation to final touches, the interior decor company exhibited professionalism and creativity, turning our home into a true reflection of our style. Exceptional service!",
  },
  {
    name: "Amit Patel",
    title: "Restaurant Owner",
    content:
      "Exceeded expectations! The interior decor company flawlessly captured our vision, delivering a space that's both breathtaking and functional. Highly recommend! From initial consultation to final touches, the interior decor company exhibited professionalism and creativity, turning our home into a true reflection of our style. Exceptional service!",
  },
]

export function TestimonialsSection() {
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
    <section ref={sectionRef} className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Look what our <span className="text-purple-600">customers say</span>
          </h1>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.name}
              className={`group hover:shadow-xl transition-all duration-300 border-0 shadow-lg ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardContent className="p-8 space-y-6">
                <div className="flex justify-center">
                  <Quote className="h-8 w-8 text-purple-600" />
                </div>
                <p className="text-gray-600 leading-relaxed italic text-center">{testimonial.content}</p>
                <div className="text-center">
                  <h3 className="text-xl font-bold text-gray-900">{testimonial.name}</h3>
                  <p className="text-purple-600 font-medium">{testimonial.title}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
