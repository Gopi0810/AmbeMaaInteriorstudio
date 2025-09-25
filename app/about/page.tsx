import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { WhatsAppFloat } from "@/components/layout/whatsapp-float"
import { AboutHeroSection } from "@/components/about/about-hero-section"
import { AboutContentSection } from "@/components/about/about-content-section"
import { AboutStatsSection } from "@/components/about/about-stats-section"
import { AboutGallerySection } from "@/components/about/about-gallery-section"
import { ConsultationSection } from "@/components/home/consultation-section"
import { Metadata } from "next"
export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover Ambe Maa Interior Studio's approach to blending style and practicality in interior design.",
  openGraph: {
    title: "About Us - Ambe Maa Interior Studio",
    description:
      "Learn about our expertise in modular furniture, kitchens, and custom interiors.",
    url: "https://yourdomain.com/about",
    images: ["/og-about.jpg"],
  },
}


export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <AboutHeroSection />
        <AboutContentSection />
        <AboutStatsSection />
        <AboutGallerySection />
        <ConsultationSection />
      </main>
      <WhatsAppFloat />
    </div>
  )
}
