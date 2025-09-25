"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin, Clock, MessageCircle, Globe } from "lucide-react"

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["+91 9945688349", "+91 9743688349"],
    description: "Call us for immediate assistance",
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@ambemaainteriorstudio.com", "support@ambemaainteriorstudio.com"],
    description: "Send us your queries anytime",
  },
  {
    icon: MapPin,
    title: "Address",
    details: ["27/2 Near Ravi Shankar school Kachamaranahalli varthur", "hobli, Bengaluru 560087"],
    description: "Visit our design studio",
  },
  {
    icon: Clock,
    title: "Working Hours",
    details: ["Mon - Sat: 9:00 AM - 7:00 PM", "Sunday: 10:00 AM - 5:00 PM"],
    description: "We're here when you need us",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    details: ["+91 9945688349"],
    description: "Quick chat for instant support",
  },
  {
    icon: Globe,
    title: "Website",
    details: ["www.ambemaainteriorstudio.com"],
    description: "Explore our online portfolio",
  },
]

export function ContactInfoSection() {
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
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Contact <span className="text-purple-600">Information</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Multiple ways to reach us. Choose the method that works best for you.
          </p>
        </div>

        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {contactInfo.map((info, index) => {
            const IconComponent = info.icon
            return (
              <Card
                key={info.title}
                className={`group hover:shadow-xl transition-all duration-300 border-0 shadow-lg ${
                  isVisible ? "animate-fade-in-up" : "opacity-0"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8 text-center space-y-4">
                  <div className="flex justify-center">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center group-hover:bg-purple-600 transition-colors">
                      <IconComponent className="h-8 w-8 text-purple-600 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{info.title}</h3>
                    <div className="space-y-1 mb-3">
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-purple-600 font-medium">
                          {detail}
                        </p>
                      ))}
                    </div>
                    <p className="text-gray-600 text-sm">{info.description}</p>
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
