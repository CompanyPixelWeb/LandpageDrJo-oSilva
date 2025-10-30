"use client"

import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"
import { useState } from "react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Maria A.",
      location: "São Paulo",
      text: "Excelente atendimento, resolveu meu processo rapidamente.",
      rating: 5,
    },
    {
      name: "Carlos P.",
      location: "Campinas",
      text: "Muito profissional e claro nas explicações.",
      rating: 5,
    },
    {
      name: "Fernanda L.",
      location: "Sorocaba",
      text: "Confiança e resultado! Recomendo.",
      rating: 5,
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  return (
    <section id="depoimentos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4">O que dizem nossos clientes</h2>
          <div className="flex items-center justify-center gap-2 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
            ))}
            <span className="font-semibold ml-2">4.9</span>
          </div>
          <p className="text-sm text-muted-foreground">312 avaliações</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
