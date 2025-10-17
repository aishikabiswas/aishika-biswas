// import type { ReactNode } from "react"

// interface SectionHeaderProps {
//   title: string
//   subtitle?: string
//   icon?: ReactNode
// }

// export function SectionHeader({ title, subtitle, icon }: SectionHeaderProps) {
//   return (
//     <div className="mb-16">
//       <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl border border-violet-700/50 bg-violet-950/40 backdrop-blur-sm mb-6">
//         {icon && <span className="text-violet-400">{icon}</span>}
//         <span className="text-sm font-semibold text-violet-300">{title}</span>
//       </div>
//       {subtitle && <p className="text-xl text-gray-300 mt-4">{subtitle}</p>}
//     </div>
//   )
// }
import type { ReactNode } from "react"

interface SectionHeaderProps {
  title: string
  subtitle?: string
  icon?: ReactNode
}

export function SectionHeader({ title, subtitle, icon }: SectionHeaderProps) {
  return (
    <div className="mb-16 text-center">
      {/* Centered title container */}
      <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-violet-700/50 bg-violet-950/40 backdrop-blur-sm mb-6 mx-auto">
        {icon && <span className="text-violet-400">{icon}</span>}
        <span className="text-sm text-violet-300">{title}</span>
      </div>
      {subtitle && <p className="text-xl text-gray-300 mt-4">{subtitle}</p>}
    </div>
  )
}
