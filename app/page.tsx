import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { WhatsAppFloat } from "@/components/layout/whatsapp-float"
import { HeroSection } from "@/components/home/hero-section"
import { DesignPassionSection } from "@/components/home/design-passion-section"
import { AboutSection } from "@/components/home/about-section"
import { ServicesSection } from "@/components/home/services-section"
import { NetworkSection } from "@/components/home/network-section"
import { PartnersSection } from "@/components/home/partners-section"
import { HowWeWorkSection } from "@/components/home/how-we-work-section"
import { GallerySection } from "@/components/home/gallery-section"
import { ValuesSection } from "@/components/home/values-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { FAQSection } from "@/components/home/faq-section"
import { ConsultationSection } from "@/components/home/consultation-section"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Home",
  description:
    "Ambe Maa Interior Studio — Modular furniture, custom interiors, and premium space design.",
  openGraph: {
    title: "Ambe Maa Interior Studio - Home",
    description:
      "Modular furniture, Corporate interiors, Custom solutions. Transform your space with us.",
    url: "https://www.ambemaainteriorstudio.com/",
    images: ["/og-image.jpg"],
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <NetworkSection />
        <PartnersSection />
        <HowWeWorkSection />
        <GallerySection />
        <ValuesSection />
        <TestimonialsSection />
        <FAQSection />
        <ConsultationSection />
      </main>
    
      <WhatsAppFloat />
    </div>
  )
}
