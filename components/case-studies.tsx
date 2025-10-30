import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp } from "lucide-react"

export function CaseStudies() {
  const cases = [
    {
      situation: "Funcionário demitido sem verbas rescisórias",
      action: "Processo trabalhista e acordo judicial",
      result: "Cliente recebeu R$ 22 mil em 3 meses",
    },
    {
      situation: "Empresa com passivo trabalhista acumulado",
      action: "Negociação extrajudicial com ex-funcionários",
      result: "Economia de 40% em custos processuais",
    },
    {
      situation: "Acidente de trabalho sem reconhecimento",
      action: "Ação de indenização por danos morais e materiais",
      result: "Indenização de R$ 85 mil + benefícios",
    },
  ]

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4">Casos de sucesso</h2>
        </div>

        <div className="space-y-6 max-w-4xl mx-auto mb-8">
          {cases.map((caseStudy, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-semibold text-sm text-muted-foreground mb-2">Situação</h3>
                  <p className="text-foreground leading-relaxed">{caseStudy.situation}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-muted-foreground mb-2">Ação</h3>
                  <p className="text-foreground leading-relaxed">{caseStudy.action}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-muted-foreground mb-2">Resultado</h3>
                  <p className="text-foreground font-semibold flex items-start gap-2">
                    <TrendingUp className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    {caseStudy.result}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg">
            Veja outros resultados
          </Button>
        </div>
      </div>
    </section>
  )
}
