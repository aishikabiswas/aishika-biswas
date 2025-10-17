import { Mail, Linkedin, Github, MapPin, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-black border-t border-violet-700/30 py-12 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <img src="/pixel.png" alt="" className="h-20"/>
            <p className="text-white/70 mb-4 max-w-md">
              Full Stack Developer & Data Analyst crafting elegant solutions with modern technologies.
            </p>
            <div className="space-y-2 text-sm text-white/60">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-violet-400" />
                <a href="mailto:aishika.biswas26@gmail.com" className="hover:text-violet-400 transition-colors">
                  aishika.biswas26@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-violet-400" />
                <span>+91 7003783742</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-violet-400" />
                <span>Kolkata, West Bengal, India</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-white/70">
              <li>
                <a href="#about" className="hover:text-violet-400 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-violet-400 transition-colors">
                  Experience
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-violet-400 transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-violet-400 transition-colors">
                  Skills
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Connect</h3>
            <ul className="space-y-2 text-white/70">
              <li>
                <a
                  href="https://www.linkedin.com/in/aishika-biswas-87b98a326/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-violet-400 transition-colors flex items-center gap-2"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/aishikabiswas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-violet-400 transition-colors flex items-center gap-2"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="mailto:aishika.biswas26@gmail.com"
                  className="hover:text-violet-400 transition-colors flex items-center gap-2"
                >
                  <Mail className="h-4 w-4" />
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-violet-700/30 mt-8 pt-8 text-center text-white/50">
  <p>&copy; 2025 • Made with ❤️ by Aishika Biswas</p>
</div>

      </div>
    </footer>
  )
}
