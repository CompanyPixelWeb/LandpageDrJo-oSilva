import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Scale, FileText, Building2, Users, Badge } from "lucide-react"

export function PracticeAreas() {
  const areas = [
    {
      icon: Scale,
      title: "Direito Trabalhista",
      description: "Reclamações, demissões, verbas rescisórias",
      isTop: true,
    },
    {
      icon: FileText,
      title: "Direito Cível",
      description: "Contratos, indenizações, cobranças",
      isTop: false,
    },
    {
      icon: Building2,
      title: "Direito Empresarial",
      description: "Assessoria a empresas e sociedades",
      isTop: true,
    },
    {
      icon: Users,
      title: "Direito de Família",
      description: "Divórcios, pensões, guarda e partilhas",
      isTop: false,
    },
  ]

  return (
    <section id="areas" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4">Especialidades Jurídicas</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Atuamos em diversas áreas com foco em soluções estratégicas
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {areas.map((area, index) => {
            const Icon = area.icon
            return (
              <Card key={index} className="p-6 hover:shadow-xl transition-all hover:-translate-y-1 relative">
                {area.isTop && (
                  <div className="absolute -top-3 right-4">
                    <span className="inline-flex items-center gap-1 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                      <Badge className="h-3 w-3" />
                      Top
                    </span>
                  </div>
                )}
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-primary/10 mb-4">
                  <Icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{area.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{area.description}</p>
                <Button variant="ghost" size="sm" className="w-full">
                  Saiba Mais
                </Button>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
