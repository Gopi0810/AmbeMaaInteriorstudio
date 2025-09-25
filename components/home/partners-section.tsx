"use client"

import Image from "next/image"

const partners = [
  { name: "Partner 1", logo: "/furniture-brand-logo.jpg" },
  { name: "Partner 2", logo: "/logo2.png" },
  { name: "Merino", logo: "/logo3.png" },
  { name: "Partner 4", logo: "/logo4.png" },
  { name: "Partner 5", logo: "/logo5.png" },
  { name: "Partner 6", logo: "/logo6.png" },
  { name: "Partner 7", logo: "/logo7.png" },
  { name: "Partner 8", logo: "/logo8.png" },
]

export function PartnersSection() {
  return (
    <section className="relative py-20 bg-gray-50 overflow-hidden">
      {/* Decorative Icon */}
      <Image
        src="/icon7.png"
        alt="chair"
        width={200}
        height={100}
        className="absolute top-16 right-16 opacity-10 animate-bounce pointer-events-none z-0"
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-left mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            <span className="text-purple-600">Our Trusted</span> Partners
          </h1>
          <h2 className="text-xl text-purple-600 font-medium">
            Collaborating with industry leaders to bring you the best.
          </h2>
        </div>

        {/* Scrolling Carousel */}
        <div className="overflow-hidden">
          <div className="flex min-w-max animate-scroll">
            {[...partners, ...partners].map((partner, index) => (
              <div
                key={index}
                className="flex items-center justify-center min-w-[150px] bg-white rounded-lg shadow-sm p-4 mx-4"
              >
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={120}
                  height={80}
                  className="max-h-16 w-auto object-contain transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tailwind keyframes */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
      `}</style>
    </section>
  )
}
