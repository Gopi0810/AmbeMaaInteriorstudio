// app/layout.tsx
import type { Metadata } from "next"
import "./globals.css"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Analytics } from "@vercel/analytics/next"


export const metadata: Metadata = {
  title: {
    default: "Ambe Maa Interior Studio - Transform Your Space",
    template: "%s | Ambe Maa Interior Studio",
  },
  description:
    "Professional interior design services specializing in modular furniture, custom designs, and complete space transformation.",
  keywords: [
    "interior design",
    "furniture",
    "modular kitchen",
    "corporate interiors",
    "custom furniture",
    "home interiors",
    "office interiors",
  ],
  openGraph: {
    title: "Ambe Maa Interior Studio - Transform Your Space",
    description:
      "We create modern, elegant, and functional interiors for homes and offices.",
    url: "https://www.ambemaainteriorstudio.com/",
    siteName: "Ambe Maa Interior Studio",
    images: [
      {
        url: "/og-image.jpg", // add this file in /public for OG preview
        width: 1200,
        height: 630,
        alt: "Ambe Maa Interior Studio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ambe Maa Interior Studio",
    description: "Modern & elegant interior design solutions.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        {/* global header (appears on every page) */}
        <Header />

        {/* push content down so fixed header doesn't overlap */}
        <main className="pt-20">{children}</main>

        {/* global footer */}
        <Footer />

        {/* Vercel analytics (already in your project) */}
        <Analytics />

        {/* Structured Data (JSON-LD) for LocalBusiness / Service */}
        <script
          key="ld-json"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HomeAndConstructionBusiness",
              name: "Ambe Maa Interior Studio",
              url: "https://www.ambemaainteriorstudio.com/",
              logo: "https://www.ambemaainteriorstudio.com/main-logo.png",
              telephone: "+91-9945688349",
              address: {
                "@type": "PostalAddress",
                streetAddress: "27/2 Ravi Shankar school kachamaranahalli varthur Hobli",
                addressLocality: "Bengalore",
                addressRegion: "Karnataka",
                postalCode: "560087",
                addressCountry: "IN",
              },
              priceRange: "₹₹",
              sameAs: [
                "https://www.facebook.com/yourpage",
                "https://www.instagram.com/ambemaainteriorstudio",
              ],
            }),
          }}
        />
      </body>
    </html>
  )
}
