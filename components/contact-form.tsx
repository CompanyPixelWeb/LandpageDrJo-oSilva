"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contato" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4">
              Envie seu caso e receba uma avaliação personalizada
            </h2>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Input type="text" placeholder="Nome completo" required className="h-12" />
                <Input type="email" placeholder="E-mail" required className="h-12" />
              </div>

              <Input type="tel" placeholder="Telefone / WhatsApp" required className="h-12" />

              <Select required>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Tipo de caso" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="trabalhista">Direito Trabalhista</SelectItem>
                  <SelectItem value="civel">Direito Cível</SelectItem>
                  <SelectItem value="empresarial">Direito Empresarial</SelectItem>
                  <SelectItem value="familia">Direito de Família</SelectItem>
                  <SelectItem value="outro">Outro</SelectItem>
                </SelectContent>
              </Select>

              <Textarea
                placeholder="Descreva brevemente seu caso (máx. 300 caracteres)"
                maxLength={300}
                rows={5}
                required
                className="resize-none"
              />

              <p className="text-xs text-muted-foreground">
                Seus dados são protegidos conforme a Lei nº 13.709/18 (LGPD).{" "}
                <a href="#" className="text-primary hover:underline">
                  Política de Privacidade
                </a>
              </p>

              <Button
                type="submit"
                size="lg"
                className="w-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                Enviar e Agendar Consulta
              </Button>

              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-3">Ou fale diretamente conosco:</p>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="border-2 hover:bg-green-50 hover:border-green-600 hover:text-green-700 bg-transparent"
                >
                  <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  Fale Agora no WhatsApp
                </Button>
              </div>
            </form>
          ) : (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
                <svg className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-serif font-bold text-2xl mb-4">Mensagem enviada com sucesso!</h3>
              <p className="text-muted-foreground mb-6">
                Recebemos seu pedido. Em até 24h entraremos em contato para agendar sua avaliação gratuita.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
