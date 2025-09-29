import { ContactHeroSection } from "@/components/contact/contact-hero-section"
import { ContactFormSection } from "@/components/contact/contact-form-section"
import { ContactInfoSection } from "@/components/contact/contact-info-section"
import { ContactMapSection } from "@/components/contact/contact-map-section"
import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Ambe Maa Interior Studio for a free consultation and quotes.",
  openGraph: {
    title: "Contact - Ambe Maa Interior Studio",
    description: "Book a consultation or drop us a message.",
    url: "https://www.ambemaainteriorstudio.com/contact",
    images: ["/og-contact.jpg"],
  },
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <ContactHeroSection />
      <ContactFormSection />
      <ContactInfoSection />
      <ContactMapSection />
    </main>
  )
}
