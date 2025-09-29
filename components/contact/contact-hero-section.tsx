"use client"

import { useEffect, useState } from "react"
import { Phone, Mail, MapPin, MessageSquare } from "lucide-react"

export default function ContactHeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="bg-gray-50 py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Get in Touch
        </h2>
        <p className="text-lg text-gray-600 mb-12">
          Have questions or want to start your interior design journey with us?
          Reach out anytime!
        </p>

        {/* Quick Contact Info */}
        <div
          className={`grid grid-cols-1 md:grid-cols-4 gap-6 mt-12 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.3s" }}
        >
          {/* Call Us */}
          <a
            href="tel:+919945688349"
            className="flex flex-col items-center gap-3 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
          >
            <Phone className="h-8 w-8 text-purple-600" />
            <span className="text-lg font-semibold text-gray-900">Call Us</span>
            <span className="text-purple-600 font-medium">
              +91 9945688349
            </span>
          </a>

          {/* Email Us */}
          <a
            href="mailto:info@ambemaainteriorstudio.com"
            className="flex flex-col items-center gap-3 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
          >
            <Mail className="h-8 w-8 text-purple-600" />
            <span className="text-lg font-semibold text-gray-900">Email Us</span>
            <span className="text-purple-600 font-medium">
              info@ambemaainteriorstudio.com
            </span>
          </a>

          {/* Visit Us */}
          <a
            href="https://www.google.com/maps/search/?api=1&query=Ambe+Maa+Interior+Studio+Bengaluru"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
          >
            <MapPin className="h-8 w-8 text-purple-600" />
            <span className="text-lg font-semibold text-gray-900">Visit Us</span>
            <span className="text-purple-600 font-medium text-center">
              Bengaluru, India
            </span>
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/919945688349?text=Hi%20I%20am%20interested%20in%20your%20interior%20design%20services"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
          >
            <MessageSquare className="h-8 w-8 text-green-600" />
            <span className="text-lg font-semibold text-gray-900">WhatsApp</span>
            <span className="text-green-600 font-medium text-center">
              Chat with us
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
