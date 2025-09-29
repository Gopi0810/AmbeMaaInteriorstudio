import { ServicesHeroSection } from "@/components/services/services-hero-section"
import { ServicesGridSection } from "@/components/services/services-grid-section"
import { ServiceProcessSection } from "@/components/services/service-process-section"
import { ServiceFaqSection } from "@/components/services/service-faq-section"
import { ConsultationSection } from "@/components/home/consultation-section"
import { Metadata } from "next"
export const metadata: Metadata = {
  title: "Services",
  description:
    "Comprehensive interior design services: modular furniture, corporate interiors, custom design & execution.",
  openGraph: {
    title: "Services - Ambe Maa Interior Studio",
    description: "Explore our services — modular furniture, corporate interiors, custom designs.",
    url: "https://www.ambemaainteriorstudio.com/services",
    images: ["/og-services.jpg"],
  },
}


export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <ServicesHeroSection />
      <ServicesGridSection />
      <ServiceProcessSection />
      <ServiceFaqSection />
      <ConsultationSection />
    </main>
  )
}
