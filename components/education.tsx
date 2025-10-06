import { GraduationCap, Calendar, MapPin } from "lucide-react"

const education = [
  {
    institution: "Universidad Argentina de la Empresa (UADE)",
    degree: "Tecnicatura Universitaria en Desarrollo de Software",
    location: "Buenos Aires, Argentina",
    period: "En curso",
    status: "current",
  },
  {
    institution: "Coderhouse",
    degree: "JavaScript, React.js, Node.js, SQL, UX/UI",
    location: "Online",
    period: "2023 – 2024",
    status: "completed",
  },
  {
    institution: "Universidad Tecnológica Nacional (UTN)",
    degree: "Programación Web Inicial",
    location: "Buenos Aires, Argentina",
    period: "2022",
    status: "completed",
  },
]

export function Education() {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="flex items-center gap-4 mb-16">
          <span className="text-primary font-mono text-xl">05.</span>
          <h2 className="text-3xl sm:text-4xl font-bold">Educación</h2>
          <div className="flex-1 h-px bg-border ml-4" />
        </div>

        <div className="space-y-8 relative before:absolute before:left-6 before:top-0 before:bottom-0 before:w-px before:bg-border">
          {education.map((edu, index) => (
            <div key={index} className="relative pl-16 group">
              <div
                className={`absolute left-3 top-2 w-6 h-6 rounded-full flex items-center justify-center ring-4 ring-background transition-all group-hover:scale-110 ${
                  edu.status === "current"
                    ? "bg-primary group-hover:ring-primary/20"
                    : "bg-muted group-hover:bg-primary/50 group-hover:ring-primary/10"
                }`}
              >
                <GraduationCap
                  className={`h-3 w-3 ${edu.status === "current" ? "text-primary-foreground" : "text-slate-100"}`}
                />
              </div>

              <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                        {edu.degree}
                      </h3>
                      <p className="text-primary font-medium">{edu.institution}</p>
                    </div>
                    {edu.status === "current" && (
                      <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full border border-primary/20">
                        En curso
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 text-sm text-slate-100">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{edu.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{edu.location}</span>
                    </div>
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
