"use client"

import { motion } from "framer-motion"
import { Card } from "./ui/card"
import { SectionHeader } from "./section-header"
import { Trophy } from "lucide-react"

interface Achievement {
  title: string
  description: string
  year: string
}

const achievements: Achievement[] = [
  {
    title: "1st Runner Up - CodeBuzz 2025",
    description: "Recognized for exceptional coding skills and problem-solving abilities",
    year: "2025",
  },
  {
    title: "MLH Event Winner - Diversion, IEM 2025",
    description: "Won at Major League Hacking event for innovative project development",
    year: "2025",
  },
]

export function AchievementsSection() {
  return (
    <section className="py-20 px-4 bg-gray-950">
      <div className="container mx-auto max-w-4xl">
        <SectionHeader title="Achievements" subtitle="Recognition and awards" icon={<Trophy className="h-4 w-4" />} />

        <div className="flex flex-col items-center gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="w-full max-w-2xl"
            >
              <Card className="bg-gradient-to-br from-violet-950/40 to-violet-900/20 border-violet-700/50 p-6 flex items-start gap-4 hover:border-violet-600/70 transition-colors">
                <Trophy className="h-6 w-6 text-violet-400 flex-shrink-0 mt-1" />
                <div className="flex-grow">
                  <h3 className="text-lg font-bold text-white">{achievement.title}</h3>
                  <p className="text-gray-300 mt-2">{achievement.description}</p>
                  <p className="text-sm text-violet-400/70 mt-2">{achievement.year}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
