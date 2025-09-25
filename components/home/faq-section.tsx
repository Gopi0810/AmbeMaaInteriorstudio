"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "How do I get in touch with Ambe Maa Interior Studio?",
    answer:
      "Simply contact us through our website, email, or phone to schedule an initial consultation. During this consultation, we'll discuss your project, style preferences, budget, and timeline.",
  },
  {
    question: "What services does Ambe Maa Interior Studio have to offer?",
    answer:
      "Ambe Maa Interior Studio offers a comprehensive range of interior design services to meet your needs. Our services include: Residential and commercial design, Space planning, design and project consultations, Furniture selection, Lighting design, Project management, Renovation services.",
  },
  {
    question: "What is the typical process for an interior design project?",
    answer:
      "Our process generally includes an initial consultation, design concept development, space planning, selecting materials and furnishings, and overseeing the installation process. We ensure to keep you involved and updated throughout each phase.",
  },
  {
    question: "How do you determine the style and design that's right for me?",
    answer:
      "We start by understanding your preferences, lifestyle, and needs. We also consider the architectural style of your space and any specific requirements you may have. We then create a design that reflects your personality and enhances your living environment.",
  },
  {
    question: "What is your pricing structure?",
    answer:
      "Our pricing varies based on the scope and complexity of the project. We provide transparent pricing and detailed quotes after our initial consultation. We offer flexible payment plans to suit different budgets.",
  },
]

export function FAQSection() {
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

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            <span className="text-purple-600">Frequently</span> asked questions
          </h2>
          <h3 className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Transformative Solutions:{" "}
            <span className="text-purple-600">
              Providing Expert Responses to Your Interior Design Queries for Tailored Living Spaces
            </span>
          </h3>
        </div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`border border-gray-200 rounded-lg overflow-hidden ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left bg-white hover:bg-gray-50 transition-colors duration-200 flex justify-between items-center"
              >
                <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                <ChevronDown
                  className={`h-5 w-5 text-purple-600 transition-transform duration-200 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
