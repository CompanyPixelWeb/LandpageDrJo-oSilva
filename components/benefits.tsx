import { Clock, Briefcase, HandshakeIcon } from "lucide-react"
import { Card } from "@/components/ui/card"

export function Benefits() {
  const benefits = [
    {
      icon: Clock,
      title: "Atendimento Rápido",
      description: "Retorno em até 24h úteis",
    },
    {
      icon: Briefcase,
      title: "Experiência Real",
      description: "Mais de 10 anos em direito trabalhista",
    },
    {
      icon: HandshakeIcon,
      title: "Transparência Total",
      description: "Honorários claros e justos",
    },
  ]

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4">Por que escolher nosso escritório?</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <Card key={index} className="p-8 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-xl mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
