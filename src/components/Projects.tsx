import { Gallery4 } from "@/components/blocks/gallery4"

const projects = [
  {
    id: "ecommerce",
    title: "E-Commerce Platform",
    description: "A premium headless e-commerce experience built with Next.js and Shopify. Designed for speed, conversion, and fluid interactions.",
    href: "#",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
  },
  {
    id: "fintech",
    title: "Fintech Dashboard",
    description: "A comprehensive analytics dashboard for modern fintech. Features real-time data visualization and a dark-mode optimized design system.",
    href: "#",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: "agency",
    title: "Creative Studio Agency",
    description: "Portfolio and case study platform for an award-winning creative agency. Focuses on cinematic scroll effects and typography.",
    href: "#",
    image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=2070&auto=format&fit=crop",
  }
]

export default function Projects() {
  return (
    <Gallery4 
      title="Project" 
      description="A showcase of recent projects focusing on premium design, cinematic motion, and robust engineering."
      items={projects} 
    />
  )
}
