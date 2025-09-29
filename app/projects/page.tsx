import { ProjectsHeroSection } from "@/components/projects/projects-hero-section"
import { ProjectsGallerySection } from "@/components/projects/projects-gallery-section"
import { ProjectsStatsSection } from "@/components/projects/projects-stats-section"
import { ConsultationSection } from "@/components/home/consultation-section"
import { Metadata } from "next"
export const metadata: Metadata = {
  title: "Projects",
  description: "Browse completed projects by Ambe Maa Interior Studio — modern homes and functional offices.",
  openGraph: {
    title: "Projects - Ambe Maa Interior Studio",
    description: "Gallery of completed interior design projects.",
    url: "https://www.ambemaainteriorstudio.com/projects",
    images: ["/og-projects.jpg"],
  },
}


export default function ProjectsPage() {
  return (
    <main className="min-h-screen">
      <ProjectsHeroSection />
      <ProjectsGallerySection />
      <ProjectsStatsSection />
      <ConsultationSection />
    </main>
  )
}
