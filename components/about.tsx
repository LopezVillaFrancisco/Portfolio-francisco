export function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-primary font-mono text-xl">01.</span>
          <h2 className="text-3xl sm:text-4xl font-bold">Sobre mí</h2>
          <div className="flex-1 h-px bg-border ml-4" />
        </div>

        <div className="space-y-6 text-muted-foreground leading-relaxed text-base sm:text-lg">
          <p>
            Desarrollador Full Stack en{" "}
            <span className="text-primary font-medium hover:underline cursor-pointer transition-colors">TodoMicro</span>
            , especializado en React, Node.js y arquitecturas escalables. Experiencia en desarrollo de aplicaciones
            internas con frontend moderno y APIs REST.
          </p>
          <p>
            Anteriormente <span className="text-primary font-medium">Next.js Developer</span> en DPS Advertising,
            construyendo componentes reutilizables con Next.js, React, Tailwind CSS y TypeScript en entornos ágiles.
          </p>
          <p>
            Estudiante de <span className="text-primary font-medium">Desarrollo de Software en UADE</span>, enfocado en
            seguir creciendo como ingeniero de software y aportar valor en proyectos de alto rendimiento.
          </p>
        </div>
      </div>
    </section>
  )
}
