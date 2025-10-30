import { Button } from "@/components/ui/button"
import { GraduationCap, Scale, MessageCircle } from "lucide-react"

export function About() {
  return (
    <section id="sobre" className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Imagem */}
          <div className="relative order-2 lg:order-1">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img src="/attorney-sitting-in-office-with-books.jpg" alt="Dr. João Silva" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Texto */}
          <div className="space-y-8 order-1 lg:order-2">
            <div>
              <h2 className="font-serif font-bold text-3xl md:text-4xl mb-6">Sobre o Dr. João Silva</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Advogado inscrito na <span className="font-semibold text-foreground">OAB/SP 000000</span>. Especialista
                em Direito Trabalhista e Empresarial, com mais de 10 anos de atuação, ajudando empresas e profissionais
                a resolver conflitos com agilidade e ética.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Formação Acadêmica</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Formado pela USP, pós-graduado em Direito Empresarial
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Scale className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Experiência Comprovada</h3>
                  <p className="text-muted-foreground leading-relaxed">Participação em mais de 800 casos concluídos</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <MessageCircle className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Atendimento Humanizado</h3>
                  <p className="text-muted-foreground leading-relaxed">Atuação transparente e atendimento humanizado</p>
                </div>
              </div>
            </div>

            <Button size="lg" className="shadow-lg hover:shadow-xl transition-all hover:scale-105">
              Agendar Conversa
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
