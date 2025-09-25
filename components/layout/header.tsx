"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-700 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
  <Link href="/" className="flex items-center">
    <img
      src="/main-logo.png"
      alt="main-logo"
      className="h-12 w-auto object-contain" // keeps logo proportionate
    />
  </Link>
</div>
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-white hover:text-purple-200 transition-colors font-medium">
              Home
            </Link>
            <Link href="/about" className="text-white hover:text-purple-200 transition-colors font-medium">
              About
            </Link>
            <Link href="/services" className="text-white hover:text-purple-200 transition-colors font-medium">
              Services
            </Link>
            <Link href="/projects" className="text-white hover:text-purple-200 transition-colors font-medium">
              Projects
            </Link>
            <Link href="/contact" className="text-white hover:text-purple-200 transition-colors font-medium">
              Contact
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button asChild className="bg-white text-purple-600 hover:bg-purple-50 font-medium px-6 py-2 rounded-full">
              <Link href="/contact">Book Free Consultation</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-md text-white hover:text-purple-200 hover:bg-purple-700"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-purple-500">
            <nav className="flex flex-col space-y-4">
              <Link
                href="/"
                className="text-white hover:text-purple-200 transition-colors font-medium px-2 py-1"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-white hover:text-purple-200 transition-colors font-medium px-2 py-1"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/services"
                className="text-white hover:text-purple-200 transition-colors font-medium px-2 py-1"
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </Link>
              <Link
                href="/projects"
                className="text-white hover:text-purple-200 transition-colors font-medium px-2 py-1"
                onClick={() => setIsMenuOpen(false)}
              >
                Projects
              </Link>
              <Link
                href="/contact"
                className="text-white hover:text-purple-200 transition-colors font-medium px-2 py-1"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <Button asChild className="bg-white text-purple-600 hover:bg-purple-50 mt-4 rounded-full">
                <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
                  Book Free Consultation
                </Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
