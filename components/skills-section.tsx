// "use client"

// import { motion } from "framer-motion"
// import { Card } from "./ui/card"
// import { SectionHeader } from "./section-header"
// import { AtSign } from "lucide-react"

// interface SkillCategory {
//   category: string
//   skills: string[]
// }

// const skillCategories: SkillCategory[] = [
//   {
//     category: "Programming Languages",
//     skills: ["Python", "JavaScript", "C++"],
//   },
//   {
//     category: "Frontend",
//     skills: ["React.js", "Tailwind CSS", "Vite", "HTML/CSS"],
//   },
//   {
//     category: "Backend",
//     skills: ["Node.js", "Express.js", "RESTful APIs"],
//   },
//   {
//     category: "Databases",
//     skills: ["MongoDB", "MySQL"],
//   },
//   {
//     category: "Tools & Technologies",
//     skills: ["Git", "GitHub", "User Authentication", "Cross-Platform Development"],
//   },
// ]

// export function SkillsSection() {
//   return (
//     <section className="py-20 px-4 bg-black" id="skills">
//       <div className="container mx-auto max-w-5xl">
//         <SectionHeader title="Skills" subtitle="Technical proficiencies and core competencies" icon={<AtSign className="h-4 w-4"/>} />

//         <div className="flex flex-col items-center gap-8 w-full">
//           {skillCategories.map((category, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5, delay: index * 0.1 }}
//               viewport={{ once: true }}
//               className="w-full max-w-3xl"
//             >
//               <Card className="bg-gradient-to-br from-violet-900/50 via-violet-800/30 to-violet-900/40 border border-violet-600/60 p-6 shadow-lg shadow-violet-900/20 hover:shadow-violet-900/40 hover:border-violet-500/80 transition-all duration-300">
//                 <h3 className="text-lg font-bold text-violet-200 mb-5 tracking-wide">{category.category}</h3>
//                 <div className="flex flex-wrap gap-3 justify-center items-center">
//                   {category.skills.map((skill, i) => (
//                     <motion.span
//                       key={i}
//                       whileHover={{ scale: 1.05, y: -2 }}
//                       className="px-4 py-2.5 bg-gradient-to-r from-violet-800/40 to-violet-700/30 text-violet-100 rounded-full text-sm font-medium border border-violet-600/40 hover:border-violet-500/70 hover:bg-gradient-to-r hover:from-violet-700/60 hover:to-violet-600/40 hover:text-violet-50 transition-all duration-200 cursor-default shadow-md shadow-violet-900/10"
//                     >
//                       {skill}
//                     </motion.span>
//                   ))}
//                 </div>
//               </Card>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }
"use client"

import { motion } from "framer-motion"
import { Card } from "./ui/card"
import { SectionHeader } from "./section-header"
import { AtSign } from "lucide-react"

interface SkillCategory {
  category: string
  skills: string[]
}

const skillCategories: SkillCategory[] = [
  {
    category: "Programming Languages",
    skills: ["Python", "JavaScript", "C++"],
  },
  {
    category: "Frontend",
    skills: ["React.js", "Tailwind CSS", "Vite", "HTML/CSS", "Next.js" ,"GSAP" ],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "RESTful APIs"],
  },
  {
    category: "Databases",
    skills: ["MongoDB", "MySQL"],
  },
  {
    category: "Tools & Technologies",
    skills: ["Git", "GitHub", "User Authentication", "Cross-Platform Development"],
  },
]

export function SkillsSection() {
  return (
    <section className="py-20 px-4 bg-black" id="skills">
      <div className="container mx-auto max-w-6xl">
        <SectionHeader
          title="Skills"
          subtitle="Technical proficiencies and core competencies"
          icon={<AtSign className="h-4 w-4" />}
        />

        {/* 💡 Horizontal layout */}
        <div className="flex flex-wrap justify-center gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex-1 min-w-[240px] max-w-[300px]"
            >
              <Card className="bg-gradient-to-br from-violet-900/20 via-violet-800/10 to-violet-900/5 border border-violet-600/60 p-6 shadow-lg shadow-violet-900/20 hover:shadow-violet-900/40 hover:border-violet-500/80 transition-all duration-300 h-full">
                <h3 className="text-lg font-bold text-violet-200 mb-5 tracking-wide text-center">
                  {category.category}
                </h3>
                <div className="flex flex-wrap gap-3 justify-center items-center">
                  {category.skills.map((skill, i) => (
                    <motion.span
                      key={i}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-4 py-2.5 bg-gradient-to-r from-violet-800/40 to-violet-700/30 text-violet-100 rounded-full text-sm font-medium border border-violet-600/40 hover:border-violet-500/70 hover:bg-gradient-to-r hover:from-violet-700/60 hover:to-violet-600/40 hover:text-violet-50 transition-all duration-200 cursor-default shadow-md shadow-violet-900/10"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
