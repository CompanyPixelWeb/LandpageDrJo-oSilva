"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Download } from "lucide-react"

export function LeadMagnet() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="py-20 bg-secondary/10">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          {!submitted ? (
            <>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/20 mb-6">
                <Download className="h-8 w-8 text-secondary" />
              </div>
              <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4">Baixe gratuitamente nosso Guia Rápido</h2>
              <p className="text-lg text-muted-foreground mb-8">Seus Direitos Trabalhistas após a Demissão</p>

              <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
                <Input type="text" placeholder="Nome completo" required className="h-12" />
                <Input type="email" placeholder="E-mail" required className="h-12" />
                <Input type="tel" placeholder="WhatsApp (opcional)" className="h-12" />

                <div className="flex items-start gap-3 text-left">
                  <Checkbox id="consent" required className="mt-1" />
                  <label htmlFor="consent" className="text-sm text-muted-foreground leading-relaxed">
                    Autorizo o contato para envio de informações e estou ciente da{" "}
                    <a href="#" className="text-primary hover:underline">
                      Política de Privacidade
                    </a>{" "}
                    (LGPD)
                  </label>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full shadow-lg hover:shadow-xl transition-all hover:scale-105"
                >
                  Baixar Guia Gratuito
                </Button>
              </form>
            </>
          ) : (
            <div className="py-12">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6">
                <svg className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-serif font-bold text-2xl mb-4">Guia enviado com sucesso!</h3>
              <p className="text-muted-foreground mb-6">
                Verifique seu e-mail. Em breve entraremos em contato para agendar sua avaliação gratuita.
              </p>
              <Button size="lg" className="shadow-lg">
                Agendar Consulta Agora
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
