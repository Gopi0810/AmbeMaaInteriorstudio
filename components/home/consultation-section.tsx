"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const consultationImages = [
  "/boutique-hotel-lobby-design.jpg",
  "/hero.jpg",
  "/modern-corporate-office-interior-design.jpg",
  "/modern-luxury-interior-design-living-room.jpg",
  "/new.jpg", 
]

export function ConsultationSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % consultationImages.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-20 bg-gradient-to-br">
      <div className="container mx-auto px-4">
        <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image Side */}
            <div className="relative h-[400px] lg:h-[500px]">
              <Image
                src={consultationImages[currentImageIndex] || "/placeholder.svg"}
                alt="Interior Design Consultation"
                fill
                className="object-cover transition-opacity duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />
            </div>

            {/* Content Side */}
            <div className="p-8 lg:p-12 flex flex-col justify-center space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Discover how our expertise can benefit you with a personalized consultation
              </h2>

              <p className="text-lg text-gray-600 leading-relaxed">
                Transform your vision into reality with our expert guidance. Our consultation process ensures every
                detail aligns with your dreams and lifestyle.
              </p>

              <Button asChild size="lg" className="bg-purple-600 hover:bg-purple-700 text-white w-fit">
                <Link href="/contact">Book A Free Consultation</Link>
              </Button>
            </div>
          </div>

          {/* Decorative Chair Image */}
          <div className="absolute bottom-4 right-4 w-20 h-20 opacity-20">
            <Image src="/chair-icon.jpg" alt="Chair" fill className="object-contain" />
          </div>
        </div>
      </div>
    </section>
  )
}
