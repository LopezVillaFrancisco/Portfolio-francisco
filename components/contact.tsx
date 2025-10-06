"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Github, Linkedin, Send } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const mailtoLink = `mailto:franlopezvilla8@gmail.com?subject=Contacto desde Portfolio - ${formData.name}&body=${formData.message}%0D%0A%0D%0AEmail: ${formData.email}`
    window.location.href = mailtoLink
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container mx-auto max-w-5xl relative z-10">
        <div className="flex items-center gap-4 mb-8">
          <span className="text-primary font-mono text-xl">06.</span>
          <h2 className="text-3xl sm:text-4xl font-bold">Contacto</h2>
          <div className="flex-1 h-px bg-border ml-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-6 hover:border-primary/50 transition-all">
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <span className="text-primary">▹</span>
                Información de Contacto
              </h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm text-muted-foreground mb-1">Email</p>
                    <a
                      href="mailto:franlopezvilla8@gmail.com"
                      className="text-foreground hover:text-primary transition-colors"
                    >
                      franlopezvilla8@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm text-muted-foreground mb-1">Ubicación</p>
                    <p className="text-foreground">Buenos Aires, Argentina</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-6 hover:border-primary/50 transition-all">
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <span className="text-primary">▹</span>
                Redes Sociales
              </h3>
              <div className="flex flex-col gap-3">
                <Button
                  asChild
                  variant="outline"
                  className="justify-start gap-3 h-12 border-border/50 hover:border-primary/50 hover:bg-primary/10 hover:text-white bg-transparent"
                >
                  <a href="https://github.com/LopezVillaFrancisco" target="_blank" rel="noopener noreferrer">
                    <Github className="h-5 w-5" />
                    <span>GitHub</span>
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="justify-start gap-3 h-12 border-border/50 hover:border-primary/50 hover:bg-primary/10 hover:text-white bg-transparent"
                >
                  <a
                    href="https://www.linkedin.com/in/francisco-lopez-villa/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="h-5 w-5" />
                    <span>LinkedIn</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-6 hover:border-primary/50 transition-all">
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <span className="text-primary">▹</span>
              Envíame un mensaje
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2 text-muted-foreground">
                  Nombre
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  className="bg-background/50 border-border/50 focus:border-primary"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2 text-muted-foreground">
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  className="bg-background/50 border-border/50 focus:border-primary"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2 text-muted-foreground">
                  Mensaje
                </label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Cuéntame sobre tu proyecto..."
                  rows={5}
                  className="bg-background/50 border-border/50 focus:border-primary resize-none"
                />
              </div>
              <Button
                type="submit"
                className="w-full gap-2 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all"
              >
                <Send className="h-4 w-4" />
                Enviar Mensaje
              </Button>
            </form>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-5xl mt-20 pt-8 border-t border-border/50 relative z-10">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Francisco López Villa</p>
        </div>
      </div>
    </section>
  )
}
