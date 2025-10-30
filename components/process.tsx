import { Button } from "@/components/ui/button"

export function Process() {
  const steps = [
    {
      number: "01",
      title: "Análise Inicial",
      description: "Envio do caso e documentos",
    },
    {
      number: "02",
      title: "Planejamento Estratégico",
      description: "Definição da melhor linha jurídica",
    },
    {
      number: "03",
      title: "Ação / Negociação",
      description: "Atuação com foco em resultado",
    },
    {
      number: "04",
      title: "Acompanhamento",
      description: "Transparência e relatórios do andamento",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4">Como funciona nosso atendimento</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="text-center space-y-4">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary text-primary-foreground font-serif font-bold text-2xl shadow-lg">
                  {step.number}
                </div>
                <h3 className="font-semibold text-xl">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-border" />
              )}
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="shadow-lg hover:shadow-xl transition-all hover:scale-105">
            Quero iniciar meu atendimento
          </Button>
        </div>
      </div>
    </section>
  )
}
