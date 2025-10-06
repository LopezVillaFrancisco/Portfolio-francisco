import { Badge } from "@/components/ui/badge"

const skillCategories = [
  {
    category: "Frontend",
    skills: ["React", "Next.js", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "React Native"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "API REST", "Python"],
  },
  {
    category: "Bases de Datos",
    skills: ["MySQL", "MongoDB", "SQL", "Firebase"],
  },
  {
    category: "Herramientas & Metodologías",
    skills: ["Git", "GitHub", "Figma", "Jira", "Scrum", "Testing", "Responsive Design"],
  },
  {
    category: "Buenas Prácticas",
    skills: ["SOLID", "Clean Architecture", "Component Architecture", "UX/UI Fundamentals"],
  },
  {
    category: "Idiomas",
    skills: ["Español (Nativo)", "Inglés (Avanzado - Cambridge B2)"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/20">
      <div className="container mx-auto max-w-5xl">
        <div className="flex items-center gap-4 mb-16">
          <span className="text-primary font-mono text-xl">04.</span>
          <h2 className="text-3xl sm:text-4xl font-bold">Skills</h2>
          <div className="flex-1 h-px bg-border ml-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="group">
              <h3 className="text-lg font-semibold mb-4 text-primary flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                <span className="text-muted-foreground">▹</span>
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="text-sm bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 hover:bg-primary/10 hover:scale-105 transition-all cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
