import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"

export function FAQ() {
  const faqs = [
    {
      question: "Como funciona a consulta inicial?",
      answer:
        "A consulta inicial é gratuita e dura aproximadamente 30 minutos. Nela, você apresenta seu caso e recebe uma avaliação preliminar sobre as possibilidades jurídicas e estratégias recomendadas.",
    },
    {
      question: "Posso ser atendido online?",
      answer:
        "Sim! Oferecemos atendimento presencial e online via videochamada. Você escolhe a modalidade que for mais conveniente para você.",
    },
    {
      question: "Quanto custa um processo?",
      answer:
        "Os honorários variam conforme a complexidade do caso. Trabalhamos com valores fixos, percentuais sobre o resultado ou modelos híbridos. Tudo é acordado de forma transparente antes de iniciar.",
    },
    {
      question: "Em quanto tempo tenho resposta?",
      answer:
        "Retornamos todos os contatos em até 24 horas úteis. Após a consulta inicial, você recebe um plano de ação em até 48 horas.",
    },
    {
      question: "Quais documentos preciso enviar?",
      answer:
        "Depende do tipo de caso, mas geralmente incluem: documentos pessoais (RG, CPF), comprovante de residência, contrato de trabalho, holerites, e qualquer documento relacionado ao seu caso específico.",
    },
    {
      question: "Qual a taxa de sucesso dos casos?",
      answer:
        "Temos uma taxa de sucesso superior a 85% em casos trabalhistas, seja por acordo ou sentença favorável. Cada caso é único e avaliamos as chances de êxito na consulta inicial.",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4">Dúvidas frequentes</h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-card rounded-lg px-6 border">
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                  <div className="mt-4">
                    <Button variant="link" className="p-0 h-auto text-primary">
                      Entre em contato →
                    </Button>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
