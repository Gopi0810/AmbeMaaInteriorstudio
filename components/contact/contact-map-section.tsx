"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Navigation, ExternalLink } from "lucide-react"

export function ContactMapSection() {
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
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Visit Our <span className="text-purple-600">Studio</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Come see our design studio and showroom. Experience our work firsthand and discuss your project in person.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Map Placeholder */}
          <Card className={`border-0 shadow-xl overflow-hidden ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
            <div className="relative h-96 bg-gray-100 flex items-center justify-center">
              <div className="text-center space-y-4">
                <MapPin className="h-16 w-16 text-purple-600 mx-auto" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Ambe Maa Interior Studio Design Studio</h3>
                  <p className="text-gray-600">
                    27/2 Near Ravi Shankar School, Kachamaranahalli, Varthur Hobli, Bengaluru 560087
                  </p>
                </div>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=27/2+Near+Ravi+Shankar+school+Kachamaranahalli+varthur+hobli+Bengaluru+560087"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Open in Google Maps
                  </Button>
                </a>
              </div>
            </div>
          </Card>

          {/* Location Details */}
          <div
            className={`space-y-8 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
            style={{ animationDelay: "0.3s" }}
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Design Studio</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Located in the heart of Bengaluru, our design studio showcases the latest in interior design trends and
                materials. Visit us to see our portfolio, meet our team, and discuss your project requirements.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Address</h4>
                  <p className="text-gray-600">
                    27/2 Near Ravi Shankar School
                    <br />
                    Kachamaranahalli, Varthur Hobli
                    <br />
                    Bengaluru, Karnataka 560087
                    <br />
                    India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Navigation className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">How to Reach</h4>
                  <p className="text-gray-600">
                    • 5 minutes walk from Ravi Shankar School
                    <br />• Parking available on-site
                    <br />• Accessible by bus routes 290-MV, 290-E, 290-EB
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=27/2+Near+Ravi+Shankar+school+Kachamaranahalli+varthur+hobli+Bengaluru+560087"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white w-full">
                  <Navigation className="h-5 w-5 mr-2" />
                  Get Directions
                </Button>
              </a>
              <Button
                size="lg"
                variant="outline"
                className="hover:bg-purple-50 hover:text-purple-600 flex-1 bg-transparent"
              >
                Schedule Visit
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
