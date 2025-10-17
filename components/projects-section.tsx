"use client"

import { motion } from "framer-motion"
import { Card } from "./ui/card"
import { ExternalLink } from "lucide-react"
import { SectionHeader } from "./section-header"
import { Asterisk } from "lucide-react"

interface Project {
  title: string
  description: string
  technologies: string[]
  link?: string
  image?: string
}

const projects: Project[] = [
  {
    title: "Alankar – E-commerce Jewelry Store",
    description:
      "An elegant jewelry e-commerce frontend with a responsive design, seamless user experience, and visually rich product display built for real-world business use.",
    technologies: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    link: "https://alankar-gamma.vercel.app/",
    image: "/alankar-preview.png",
  },
  {
    title: "BelaVista Hostel – Booking Website",
    description:
      "A clean and user-friendly hostel booking interface showcasing modern UI patterns, responsive layouts, and real-time room availability sections.",
    technologies: ["React", "Vite", "Tailwind CSS"],
    link: "https://belavista-hostel.vercel.app/",
    image: "/belavista-hostel.png",
  },
  {
    title: "Bhoj Caterers – Food Catering Website",
    description:
      "A responsive catering service website built for local businesses, featuring intuitive navigation, rich visuals, and optimized load performance.",
    technologies: ["React", "Vite", "Tailwind CSS"],
    link: "https://new-bhoj-caterer.vercel.app/",
    image: "/bhoj-caterer.png",
  },
  {
    title: "TrackED – Customised Learning Platform",
    description:
      "A personalized learning platform that provides custom educational content, real-time tracking, and analytics dashboards for students.",
    technologies: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    link: "https://track-ed-enigma.vercel.app/",
    image: "/track-ed.png",
  },
  {
    title: "Calverts Digital – Branding Agency Website",
    description:
      "A minimal yet powerful digital agency website built for a design and marketing brand, focusing on animations, clean structure, and high performance.",
    technologies: ["React", "Vite", "Tailwind CSS"],
    link: "https://calverts-digital.vercel.app/",
    image: "/calverts-digital.png",
  },
  {
    title: "Ray’s Healthy Living – Health & Wellness Platform",
    description:
      "A health-focused platform offering wellness content, fitness tips, and lifestyle resources with a clean and engaging user interface.",
    technologies: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    link: "https://rays-healthy-living-phi.vercel.app/",
    image: "/rays-healthy-living.png",
  },
]

export function ProjectsSection() {
  return (
    <section className="py-20 px-4 bg-gray-950" id="projects">
      <div className="container mx-auto max-w-5xl">
        <SectionHeader
          title="Featured Projects"
          subtitle="Showcasing my best work and technical expertise"
          icon={<Asterisk className="h-6 w-6" />}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-gradient-to-br from-violet-900/40 to-violet-800/20 border-violet-700/50 p-6 h-full flex flex-col hover:border-violet-500 transition-colors">
                {project.image && (
                  <div className="mb-4 rounded-lg overflow-hidden h-40 bg-violet-900/20">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-gray-300 mb-4 flex-grow">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-violet-900/30 text-violet-300 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-violet-400 hover:text-violet-300 transition-colors"
                  >
                    View Project <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                )}
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
