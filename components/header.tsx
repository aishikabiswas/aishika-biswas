"use client"

import { Button } from "./ui/button"

export function Header() {
  return (
    <header className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50">
      <div className="flex items-center justify-center gap-6 px-6 py-3 rounded-2xl border bg-violet-950/40 backdrop-blur-lg border-violet-700/30 shadow-lg transition-all duration-300">
        
        <div className="transform transition-transform duration-200 hover:scale-105">
          <img
  className="h-10 aspect-square object-contain mx-auto opacity-60 hover:opacity-100 transition-opacity max-w-[40px]"
  src="/pixel.png"
  alt="Logo"
/>

        </div>

        <nav className="hidden md:flex items-center gap-6">
          <a
            href="#about"
            className="relative text-silver-200/80 hover:text-silver-100 transition-all duration-300 group px-3 py-1 rounded-lg hover:bg-violet-400/10"
          >
            About
            <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-violet-400 transition-all duration-200 group-hover:w-4"></span>
          </a>
          <a
            href="#projects"
            className="relative text-silver-200/80 hover:text-silver-100 transition-all duration-300 group px-3 py-1 rounded-lg hover:bg-violet-400/10"
          >
            Projects
            <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-violet-400 transition-all duration-200 group-hover:w-4"></span>
          </a>
          <a
            href="#skills"
            className="relative text-silver-200/80 hover:text-silver-100 transition-all duration-300 group px-3 py-1 rounded-lg hover:bg-violet-400/10"
          >
            Skills
            <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-violet-400 transition-all duration-200 group-hover:w-4"></span>
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="text-silver-200/80 hover:text-silver-100 hover:bg-violet-400/10 transition-all duration-200 rounded-xl"
          >
            Contact
          </Button>
         <a
  href="/Resume_Aishika_Biswas.pdf" 
  download="Aishika_Biswas_Resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
>
  <Button
    size="sm"
    className="bg-violet-600 hover:bg-violet-700 text-white transform transition-all duration-200 hover:scale-105 hover:shadow-lg rounded-xl"
  >
    Resume
  </Button>
</a>

        </div>
      </div>
    </header>
  )
}
