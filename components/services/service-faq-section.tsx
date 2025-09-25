"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronDown, ChevronUp } from "lucide-react"

const faqs = [
  {
    question: "How long does a typical interior design project take?",
    answer:
      "The timeline varies depending on the scope of work. A single room can take 2-4 weeks, while a complete home renovation may take 2-6 months. We provide detailed timelines during the initial consultation.",
  },
  {
    question: "Do you work within specific budgets?",
    answer:
      "Yes, we work with various budget ranges and will discuss your budget during the initial consultation. We'll create a design plan that maximizes your investment and delivers the best value.",
  },
  {
    question: "Can I see the design before implementation?",
    answer:
      "We provide detailed 3D visualizations, floor plans, and material samples so you can see exactly how your space will look before any work begins.",
  },
  {
    question: "Do you handle the construction and installation?",
    answer:
      "Yes, we have a team of skilled craftsmen and trusted contractors who handle all aspects of implementation, from construction to final installation and styling.",
  },
  {
    question: "What if I don't like the initial design concept?",
    answer:
      "We offer revisions to ensure you're completely satisfied with the design. Our goal is to create a space that perfectly reflects your vision and lifestyle.",
  },
  {
    question: "Do you provide furniture and accessories?",
    answer:
      "Yes, we can source and provide all furniture, accessories, and decor items as part of our comprehensive service, or work with pieces you already own.",
  },
]

export function ServiceFaqSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Frequently Asked <span className="text-purple-600">Questions</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get answers to common questions about our interior design services and process.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <Card
              key={index}
              className={`border-0 shadow-lg hover:shadow-xl transition-all duration-300 ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-0">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</h3>
                  {openIndex === index ? (
                    <ChevronUp className="h-5 w-5 text-purple-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-purple-600 flex-shrink-0" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
