"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, Palette, Shield, MessageCircle } from "lucide-react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0">
        <Image
          src="/hero.jpg"
          alt="Modern Interior Background"
          fill
          className="object-cover"
          priority
        />
        {/* Purple overlay with geometric pattern */}
        <div className="absolute inset-0">
          <svg className="w-full h-full opacity-20" viewBox="0 0 1200 800" fill="none">
            <defs>
              <pattern id="network" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <circle cx="50" cy="50" r="2" fill="white" opacity="0.6" />
                <circle cx="0" cy="0" r="1" fill="white" opacity="0.4" />
                <circle cx="100" cy="0" r="1" fill="white" opacity="0.4" />
                <circle cx="0" cy="100" r="1" fill="white" opacity="0.4" />
                <circle cx="100" cy="100" r="1" fill="white" opacity="0.4" />
                <line x1="50" y1="50" x2="0" y2="0" stroke="white" strokeWidth="0.5" opacity="0.3" />
                <line x1="50" y1="50" x2="100" y2="0" stroke="white" strokeWidth="0.5" opacity="0.3" />
                <line x1="50" y1="50" x2="0" y2="100" stroke="white" strokeWidth="0.5" opacity="0.3" />
                <line x1="50" y1="50" x2="100" y2="100" stroke="white" strokeWidth="0.5" opacity="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#network)" />
          </svg>
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          <div className={`space-y-8 ${isVisible ? "animate-slide-in-left" : "opacity-0"}`}>
            <div className="space-y-2 mb-8">
              <div className="w-16 h-1 bg-white/60"></div>
            </div>

            <div className="space-y-6 bg">
              <div className="flex items-center space-x-4 p-4 bg-black/20 backdrop-blur-sm rounded-2xl border border-white/20">
                <div className="bg-gray/20 p-4 rounded-full flex-shrink-0">
                  <Home className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-medium text-lg bg-">Your Dream Spaces Await</h4>
                  <p className="text-white/80 text-sm">Transform your vision into reality</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-black/20 backdrop-blur-sm rounded-2xl border border-white/20">
                <div className="bg-white/20 p-4 rounded-full flex-shrink-0">
                  <Palette className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-medium text-lg">Tailored Sophistication</h4>
                  <p className="text-white/80 text-sm">Personalized design solutions</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-black/20 backdrop-blur-sm rounded-2xl border border-white/20">
                <div className="bg-white/20 p-4 rounded-full flex-shrink-0">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-medium text-lg">Assured Quality</h4>
                  <p className="text-white/80 text-sm">Excellence in every detail</p>
                </div>
              </div>
            </div>
          </div>

          <div className={`space-y-8 text-right ${isVisible ? "animate-slide-in-right" : "opacity-0"}`}>
            <div className="space-y-6">
              {/* Logo */}
              

              {/* Brand Name */}
              <h1 className="text-5xl lg:text-6xl font-bold text-red-500">Ambe Maa Interior Studio</h1>

              {/* Tagline */}
              <h2 className="text-xl lg:text-2xl text-white/90 font-medium leading-relaxed">
                Discover Unmatched Sophistication,
                <br />
                Where Elegance Knows No Bounds.
              </h2>

              {/* CTA Button */}
              <Button
                asChild
                size="lg"
                className="bg-purple-500 hover:bg-purple-600 text-white border-0 px-8 py-3 rounded-full text-lg font-medium"
              >
                <Link href="/contact" className="flex items-center space-x-2">
                  <span>Explore more</span>
                  <MessageCircle className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
