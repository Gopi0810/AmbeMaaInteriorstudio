import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, Instagram, Facebook, MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-100">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            
            <h3 className="text-xl font-semibold text-white">Ambe Maa Interior Studio</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Embark on a journey through our innovative designs, where creativity knows no bounds and passion is the
              driving force of every project.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/" className="text-gray-300 hover:text-white transition-colors text-sm">
                Home
              </Link>
              <Link href="/about" className="text-gray-300 hover:text-white transition-colors text-sm">
                About us
              </Link>
              <Link href="/services" className="text-gray-300 hover:text-white transition-colors text-sm">
                Available Services
              </Link>
              <Link href="/projects" className="text-gray-300 hover:text-white transition-colors text-sm">
                View our projects
              </Link>
              <Link href="/contact" className="text-gray-300 hover:text-white transition-colors text-sm">
                Contact us
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Services Offered</h3>
            <div className="flex flex-col space-y-2">
              <span className="text-gray-300 text-sm">Modular Furniture and Installation</span>
              <span className="text-gray-300 text-sm">Custom Furniture</span>
              <span className="text-gray-300 text-sm">Space Planning and Layout Design</span>
              <span className="text-gray-300 text-sm">Furniture Restoration and Refurbishment</span>
              <span className="text-gray-300 text-sm">Consultation Services</span>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact Us</h3>
            <div className="flex flex-col space-y-3">
              <a
                href="mailto:karniinterior07@gmail.com"
                className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors text-sm"
              >
                <Mail size={16} />
                <span>ambemaainteriorstudio@gmail.com</span>
              </a>
              <a
                href="tel:+919206569822"
                className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors text-sm"
              >
                <Phone size={16} />
                <span>+91 9945688349</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">All Rights Reserved</div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              <a
                href="https://www.instagram.com/ambemaainteriorstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://wa.me/919945688349"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <MessageCircle size={20} />
              </a>
            </div>

            <div className="flex items-center space-x-4 text-gray-400 text-sm">
              <Link href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <span>|</span>
              <Link href="#" className="hover:text-white transition-colors">
                Terms Of Use
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
