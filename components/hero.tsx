"use client"

import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react"
import { useEffect, useState } from "react"

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    setIsVisible(true)

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 animate-gradient" />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,200,255,0.15),rgba(255,255,255,0))] transition-transform duration-300 ease-out"
        style={{
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
        }}
      />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/30 rounded-full animate-float" />
        <div
          className="absolute top-1/3 right-1/4 w-3 h-3 bg-accent/20 rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-primary/40 rounded-full animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-1 h-1 bg-accent/30 rounded-full animate-float"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <div
        className={`container mx-auto max-w-5xl text-center relative z-10 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="space-y-8">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-balance leading-tight animate-scale-in opacity-0 stagger-2">
            <span className="animate-text-gradient inline-block">Francisco López Villa</span>
          </h1>

          <p className="text-2xl sm:text-3xl md:text-4xl text-muted-foreground text-balance font-light animate-slide-up opacity-0 stagger-3">
            <span className="relative inline-block">
              Full Stack Developer
              <span className="absolute inset-0 blur-xl bg-primary/20 animate-glow" />
            </span>
          </p>

          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed animate-reveal opacity-0 stagger-4">
            Especializado en crear experiencias web modernas y escalables con{" "}
            <span className="text-primary font-medium hover:text-accent transition-colors cursor-default">React</span>,{" "}
            <span className="text-primary font-medium hover:text-accent transition-colors cursor-default">Next.js</span>{" "}
            y{" "}
            <span className="text-primary font-medium hover:text-accent transition-colors cursor-default">Node.js</span>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-8 animate-slide-up opacity-0 stagger-5">
            <Button
              asChild
              size="lg"
              className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:shadow-2xl hover:shadow-primary/40 hover:scale-110 magnetic-hover relative overflow-hidden group"
            >
              <a href="#contact">
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                <Mail className="h-4 w-4 group-hover:rotate-12 transition-transform" />
                Contacto
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="gap-2 border-primary/30 hover:border-primary hover:bg-primary/10 hover:text-white transition-all hover:scale-110 magnetic-hover bg-transparent animate-glow-border"
            >
              <a href="https://github.com/LopezVillaFrancisco" target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4 group-hover:rotate-12 transition-transform" />
                GitHub
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="gap-2 border-primary/30 hover:border-primary hover:bg-primary/10 hover:text-white transition-all hover:scale-110 magnetic-hover bg-transparent animate-glow-border"
            >
              <a href="https://www.linkedin.com/in/francisco-lopez-villa/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-4 w-4 group-hover:rotate-12 transition-transform" />
                LinkedIn
              </a>
            </Button>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-all animate-bounce hover:scale-125 group"
      >
        <div className="relative">
          <ArrowDown className="h-6 w-6 relative z-10" />
          <div className="absolute inset-0 blur-lg bg-primary/30 group-hover:bg-primary/50 transition-colors" />
        </div>
      </a>
    </section>
  )
}
