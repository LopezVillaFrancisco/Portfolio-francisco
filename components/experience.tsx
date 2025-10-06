import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin } from "lucide-react"

const experiences = [
  {
    company: "TodoMicro",
    position: "Desarrollador Full Stack",
    location: "Buenos Aires, Argentina",
    period: "Julio 2025 – Actualidad",
    description: [
      "Desarrollé APIs RESTful, rutas y controladores con Node.js + Express para manejar la lógica del servidor y garantizar escalabilidad.",
      "Diseñé y optimicé consultas SQL y stored procedures en MySQL, mejorando la eficiencia en la gestión de datos.",
      "Construí interfaces dinámicas, responsivas y accesibles con HTML5, CSS3 y JavaScript adaptadas a requerimientos de negocio.",
      "Implementé mejoras de performance, debugging y refactorización de código, aplicando buenas prácticas y principios SOLID.",
    ],
    technologies: ["Node.js", "Express.js", "MySQL", "React", "JavaScript", "HTML5", "CSS3"],
  },
  {
    company: "DPS Advertising Software Solutions",
    position: "Next.js Developer",
    location: "Buenos Aires, Argentina",
    period: "Marzo 2024 – Octubre 2024",
    description: [
      "Desarrollé componentes frontend reutilizables y escalables con React.js y Next.js, siguiendo buenas prácticas de arquitectura.",
      "Integré funcionalidades colaborando estrechamente con el equipo de diseño (Figma) para asegurar consistencia en UX/UI.",
      "Mejoré el rendimiento de la interfaz aplicando optimizaciones en renderizado, manejo de estado y carga de recursos.",
      "Consolidé experiencia en control de versiones con Git y en la gestión de tareas con Jira en entornos colaborativos.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Figma", "Git", "Jira"],
  },
  {
    company: "AllXSkills Web App",
    position: "Frontend Developer (Freelance)",
    location: "Remoto",
    period: "2024",
    description: [
      "Construí desde cero una aplicación web responsive a partir de prototipos UX/UI, asegurando consistencia en diseño y usabilidad.",
      "Diseñé e implementé una arquitectura de componentes reutilizables en React.js/Next.js, orientada a la escalabilidad y mantenibilidad.",
      "Apliqué un enfoque mobile-first en el desarrollo de interfaces, priorizando la experiencia del usuario en dispositivos móviles.",
    ],
    technologies: ["React", "Next.js", "Tailwind CSS", "Git"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/20">
      <div className="container mx-auto max-w-5xl">
        <div className="flex items-center gap-4 mb-16">
          <span className="text-primary font-mono text-xl">02.</span>
          <h2 className="text-3xl sm:text-4xl font-bold">Experiencia</h2>
          <div className="flex-1 h-px bg-border ml-4" />
        </div>

        <div className="space-y-12 relative before:absolute before:left-0 before:top-0 before:bottom-0 before:w-px before:bg-border md:before:left-8">
          {experiences.map((exp, index) => (
            <div key={index} className="relative pl-0 md:pl-20 group">
              <div className="hidden md:block absolute left-[1.875rem] top-2 w-3 h-3 rounded-full bg-primary ring-4 ring-background transition-all group-hover:scale-125 group-hover:ring-primary/20" />

              <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-6 sm:p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-semibold text-foreground group-hover:text-primary transition-colors">
                        {exp.position}
                      </h3>
                      <p className="text-lg text-primary font-medium flex items-center gap-2">{exp.company}</p>
                    </div>
                    <div className="flex flex-col gap-1 text-sm text-slate-100">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                  <ul className="space-y-3 text-slate-50">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex gap-3 leading-relaxed">
                        <span className="text-primary mt-1.5 font-bold">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
