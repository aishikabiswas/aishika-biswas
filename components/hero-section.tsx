import { Button } from "./ui/button"
import { ArrowRight, Github, Linkedin } from "lucide-react"
import { ParticleTextEffect } from "./particle-text-effect"
import { InfiniteSlider } from "./ui/infinite-slider"
import { ProgressiveBlur } from "./ui/progressive-blur"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden flex flex-col justify-between min-h-[90vh] sm:min-h-screen px-4 py-16 sm:py-20">
      {/* Particle Text */}
      <div className="flex-1 flex flex-col items-center justify-center pt-16 sm:pt-24 md:pt-40">
        <ParticleTextEffect words={["Aishika", "Biswas", "Full Stack", "Developer"]} />
      </div>

      {/* Intro and Buttons */}
      <div className="container mx-auto text-center relative z-10 mt-10 sm:mt-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-base sm:text-lg md:text-xl font-semibold text-violet-200 mb-6">
            Building elegant solutions with modern web technologies
          </h2>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <a
              href="https://github.com/aishikabiswas"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-white hover:bg-gray-200 text-black group rounded-full px-6 py-2">
                Github
                <Github className="ml-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>

            <a
              href="https://www.linkedin.com/in/aishika-biswas-87b98a326/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="outline"
                className="border-violet-600 text-violet-200 hover:bg-violet-900/40 bg-transparent rounded-full px-6 py-2"
              >
                Get In Touch
                <Linkedin className="ml-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
              </Button>
            </a>
          </div>
        </div>

        {/* Tech Stack Slider */}
        <div className="mt-10 sm:mt-16">
          <div className="group relative max-w-6xl mx-auto px-4">
            <div className="flex flex-col items-center md:flex-row md:items-center">
              <div className="w-full md:w-auto md:border-r md:border-violet-600 md:pr-6 mb-4 md:mb-0">
                <p className="text-center md:text-end text-sm text-violet-300/60 tracking-wide">
                  Tech Stack & Tools
                </p>
              </div>

              <div className="relative py-6 w-full md:w-[calc(100%-11rem)]">
                <InfiniteSlider durationOnHover={20} duration={40} gap={96}>
                  {[
                    "react",
                    "nodejs",
                    "javascript",
                    "mongodb",
                    "mysql",
                    "tailwindcss",
                    "python",
                    "git",
                  ].map((tech) => (
                    <div key={tech} className="flex">
                      <img
                        className="mx-auto h-10 w-fit invert opacity-60 hover:opacity-100 transition-opacity"
                        src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${tech}/${tech}-original.svg`}
                        alt={`${tech} Logo`}
                        height="32"
                        width="auto"
                      />
                    </div>
                  ))}
                </InfiniteSlider>

                {/* Progressive Blurs */}
                <ProgressiveBlur
                  className="pointer-events-none absolute left-0 top-0 h-full w-16 sm:w-20"
                  direction="left"
                  blurIntensity={1}
                />
                <ProgressiveBlur
                  className="pointer-events-none absolute right-0 top-0 h-full w-16 sm:w-20"
                  direction="right"
                  blurIntensity={1}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
