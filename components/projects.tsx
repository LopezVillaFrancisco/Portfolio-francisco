import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "Real Estate Platform",
    description:
      "Plataforma inmobiliaria moderna con diseño responsive y navegación intuitiva. Incluye búsqueda de propiedades y sistema de contacto.",
    image: "/real-estate-hero.png",
    technologies: ["React", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/LopezVillaFrancisco/Real-Estate-Page",
    demo: "https://franciscolopezvillarealestate.netlify.app/",
  },
  {
    title: "SolarPanelPro",
    description:
      "Sitio web profesional para servicios de instalación de paneles solares con diseño elegante y llamadas a la acción efectivas.",
    image: "/solar-panel-hero.png",
    technologies: ["React", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/LopezVillaFrancisco/SolarPanel",
    demo: "https://solarpanelpage.netlify.app/",
  },
  {
    title: "AllxSkills",
    description:
      "Plataforma educativa para desarrollo de habilidades blandas con interfaz moderna y experiencia de usuario optimizada.",
    image: "/allxskills-hero.png",
    technologies: ["React", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/LopezVillaFrancisco/FullStack-Project",
    demo: "https://allxskills.netlify.app/",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="flex items-center gap-4 mb-16">
          <span className="text-primary font-mono text-xl">03.</span>
          <h2 className="text-3xl sm:text-4xl font-bold">Proyectos</h2>
          <div className="flex-1 h-px bg-border ml-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2"
            >
              <div className="aspect-video bg-muted relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              </div>

              <div className="p-6 flex flex-col">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-50 text-sm mb-4 leading-relaxed flex-1">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="text-xs border-primary/30 text-primary">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Button asChild variant="ghost" size="sm" className="gap-2 hover:text-white hover:bg-primary/10">
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" />
                      Código
                    </a>
                  </Button>
                  {project.demo && (
                    <Button asChild variant="ghost" size="sm" className="gap-2 hover:text-white hover:bg-primary/10">
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4" />
                        Demo
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
