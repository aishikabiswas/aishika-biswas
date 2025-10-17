"use client"

import { motion } from "framer-motion"
import { Card } from "./ui/card"
import { SectionHeader } from "./section-header"
import { Briefcase } from "lucide-react"

interface ExperienceItem {
  title: string
  company: string
  period: string
  description: string[]
}

const experiences: ExperienceItem[] = [
  {
    title: "Full Stack Developer Intern",
    company: "Mekyek",
    period: "August 2025 - Present",
    description: [
      "Built responsive UI using React.js and Tailwind CSS",
      "Integrated APIs for dynamic restaurant data and user authentication",
      "Improved UI/UX, performance, and navigation flow",
      "Developed reusable components and handled Git-based collaboration",
    ],
  },
  {
    title: "Frontend Developer & Social Media Manager",
    company: "Offbeat India",
    period: "January 2025 - July 2025",
    description: [
      "Developed and maintained company website using MERN stack",
      "Focused on UI/UX design and responsive implementation",
      "Integrated and managed RESTful APIs for dynamic content",
      "Contributed to digital growth through content creation and design",
    ],
  },
  {
    title: "Website Developer",
    company: "Alankar",
    period: "May 2025 - June 2025",
    description: [
      "Built fully responsive e-commerce frontend for jewelry business",
      "Used React, Vite, and Tailwind CSS for modern development",
      "Ensured pixel-perfect UI design across all devices",
      "Deployed on Vercel: alankar-gamma.vercel.app",
    ],
  },
]

export function ExperienceSection() {
  return (
    <section className="py-20 px-4 bg-black">
      <div className="container mx-auto max-w-4xl">
        <SectionHeader
          title="Experience"
          subtitle="Professional journey and key projects"
          icon={<Briefcase className="h-4 w-4" />}
        />

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-gradient-to-br from-violet-950/40 to-violet-900/20 border-violet-700/50 p-6 hover:border-violet-600/70 transition-colors">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                    <p className="text-violet-300">{exp.company}</p>
                  </div>
                  <p className="text-sm text-violet-400/70 mt-2 md:mt-0">{exp.period}</p>
                </div>
                <ul className="space-y-2">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-gray-300 flex items-start">
                      <span className="text-violet-400 mr-3 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
