"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Eye, ArrowRight } from "lucide-react"
import Image from "next/image"

const categories = ["All", "Residential", "Commercial", "Kitchen", "Bedroom", "Living Room", "Bathroom"]

const projects = [
  {
    id: 1,
    title: "Modern Luxury Villa",
    category: "Residential",
    location: "Mumbai, India",
    description:
      "A stunning modern villa featuring contemporary design elements with luxury finishes and smart home integration.",
    image: "/villa.jpg",
    tags: ["Modern", "Luxury", "Smart Home"],
  },
  {
    id: 2,
    title: "Corporate Office Design",
    category: "Commercial",
    location: "Delhi, India",
    description:
      "Professional office space designed to enhance productivity and reflect the company's innovative culture.",
    image: "/corporate.jpg",
    tags: ["Corporate", "Professional", "Productivity"],
  },
  {
    id: 3,
    title: "Modular Kitchen Design",
    category: "Kitchen",
    location: "Bangalore, India",
    description: "Functional and stylish modular kitchen with premium appliances and optimized storage solutions.",
    image: "/modern-modular-kitchen-furniture.jpg",
    tags: ["Modular", "Functional", "Storage"],
  },
  {
    id: 4,
    title: "Master Bedroom Suite",
    category: "Bedroom",
    location: "Chennai, India",
    description: "Elegant master bedroom with walk-in closet and en-suite bathroom featuring luxury finishes.",
    image: "/badroom3.jpg",
    tags: ["Luxury", "Suite", "Elegant"],
  },
  {
    id: 5,
    title: "Contemporary Living Room",
    category: "Living Room",
    location: "Pune, India",
    description: "Open-concept living room with modern furniture and artistic lighting creating a warm atmosphere.",
    image: "/living-room2.jpg",
    tags: ["Contemporary", "Open Concept", "Artistic"],
  },
  {
    id: 6,
    title: "Spa-Style Bathroom",
    category: "Bathroom",
    location: "Hyderabad, India",
    description: "Luxurious bathroom design with spa-like features including rainfall shower and premium fixtures.",
    image: "/spa.jpg",
    tags: ["Spa", "Luxury", "Premium"],
  },
  {
    id: 7,
    title: "Boutique Hotel Lobby",
    category: "Commercial",
    location: "Goa, India",
    description: "Sophisticated hotel lobby design combining local culture with modern luxury hospitality standards.",
    image: "/hotal.jpg",
    tags: ["Hospitality", "Cultural", "Sophisticated"],
  },
  {
    id: 8,
    title: "Family Home Renovation",
    category: "Residential",
    location: "Kolkata, India",
    description: "Complete home renovation transforming a traditional house into a modern family-friendly space.",
    image: "/home.jpg",
    tags: ["Renovation", "Family", "Traditional"],
  },
  {
    id: 9,
    title: "Pooja-unit",
    category: "Residential",
    location: "bengluru, India",
    description: "Complete home renovation transforming a traditional house into a modern family-friendly space.",
    image: "/pooja.jpg",
    tags: ["pooja-unit", "Family", "Traditional"],
  },
]

export function ProjectsGallerySection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeCategory, setActiveCategory] = useState("All")
  const [filteredProjects, setFilteredProjects] = useState(projects)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (activeCategory === "All") {
      setFilteredProjects(projects)
    } else {
      setFilteredProjects(projects.filter((project) => project.category === activeCategory))
    }
  }, [activeCategory])

  return (
    <section ref={sectionRef} className="relative py-20 bg-white overflow-hidden">
<Image
  src="/icon5.png"
  alt="sofa"
  width={250}
  height={250}
  className="absolute top-10 left-10 opacity-10 pointer-events-none animate-float z-0"
/>


      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Featured <span className="text-purple-600">Projects</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Discover our latest interior design projects showcasing creativity, functionality, and exceptional attention
            to detail.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                className={`${
                  activeCategory === category
                    ? "bg-purple-600 hover:bg-purple-700 text-white"
                    : "hover:bg-purple-50 hover:text-purple-600"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Card
              key={project.id}
              className={`group hover:shadow-xl transition-all duration-300 border-0 shadow-lg overflow-hidden ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button size="sm" className="bg-white text-purple-600 hover:bg-purple-50">
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                </div>
                <Badge className="absolute top-4 left-4 bg-purple-600 text-white">{project.category}</Badge>
              </div>
              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-purple-600 font-medium mb-3">{project.location}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{project.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full group-hover:bg-purple-600 group-hover:text-white transition-colors bg-transparent"
                >
                  View Project
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="hover:bg-purple-600 hover:text-white bg-transparent">
            Load More Projects
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
