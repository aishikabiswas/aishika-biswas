"use client"

import { motion } from "framer-motion"
import { Card } from "./ui/card"
import { SectionHeader } from "./section-header"
import { UserRound } from "lucide-react"

export function AboutSection() {
  return (
    <section className="py-20 px-4 bg-black" id="about">
      <div className="container mx-auto max-w-6xl">
        <SectionHeader title="About Me" subtitle="Get to know my background and passion" icon={<UserRound className="h-4 w-4" />}/>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left vertical box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="md:col-span-1 md:row-span-2"
          >
            <Card className="bg-gradient-to-br from-violet-900/20 to-violet-800/10 border-violet-700/40 p-8 h-full">
              <h3 className="text-2xl font-bold text-violet-300 mb-4">Who I Am</h3>
              <p className="text-gray-300 leading-relaxed">
                I'm Aishika Biswas, a Full Stack Developer and Data Analyst based in Kolkata, West Bengal. Passionate
                about building responsive, user-centric web applications and leveraging data to drive meaningful
                insights.
              </p>
            </Card>
          </motion.div>

          {/* Right top horizontal box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <Card className="bg-gradient-to-br from-violet-900/20 to-violet-800/10 border-violet-700/40 p-8 h-full">
              <h3 className="text-xl font-bold text-violet-300 mb-3">Education & Background</h3>
              <p className="text-gray-300 leading-relaxed">
                Currently pursuing my Bachelor's degree in Electronics and Communication Engineering at Kalyani
                Government Engineering College (CGPA: 8.34). I combine my technical education with practical experience
                in modern web development and data analysis.
              </p>
            </Card>
          </motion.div>

          {/* Right bottom horizontal box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <Card className="bg-gradient-to-br from-violet-900/20 to-violet-800/10 border-violet-700/40 p-8 h-full">
              <h3 className="text-xl font-bold text-violet-300 mb-3">My Approach</h3>
              <p className="text-gray-300 leading-relaxed">
                I'm driven by the intersection of design and development, constantly seeking to create elegant solutions
                to complex problems. My expertise spans the MERN stack with strong proficiency in Python, JavaScript,
                and C++, focusing on performance and user experience.
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
