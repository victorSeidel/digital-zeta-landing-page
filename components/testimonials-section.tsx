"use client"

import { Card } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

export function TestimonialsSection() 
{
    const testimonials = [
        {
            name: "Maria Silva",
            role: "CEO, Loja Virtual Fashion",
            content:
                "A Digital Zeta transformou completamente nosso e-commerce. Com o agente I.A no WhatsApp, aumentamos as vendas em 250% e o atendimento ficou disponível 24/7. Simplesmente incrível!",
            rating: 5,
        },
        {
            name: "João Santos",
            role: "Proprietário, Academia Fitness Pro",
            content:
                "O trabalho de tráfego pago e branding foi excepcional. Nossa presença digital cresceu exponencialmente e conseguimos triplicar o número de matrículas em apenas 3 meses.",
            rating: 5,
        },
        {
            name: "Ana Costa",
            role: "Diretora de Marketing, Tech Solutions",
            content:
                "A consultoria da Digital Zeta nos ajudou a reestruturar toda nossa estratégia digital. O método Ampulheta é realmente eficaz e os resultados apareceram rapidamente.",
            rating: 5,
        },
        {
            name: "Carlos Oliveira",
            role: "Fundador, Restaurante Sabor & Arte",
            content:
                "Implementamos o agente I.A para pedidos e reservas. A automação economizou tempo da equipe e melhorou muito a experiência dos clientes. Recomendo demais!",
            rating: 5,
        },
        {
            name: "Fernanda Lima",
            role: "Gerente, Clínica Estética Bella",
            content:
                "O trabalho de branding e redes sociais foi impecável. Nossa identidade visual ficou moderna e profissional, e o engajamento nas redes aumentou 400%.",
            rating: 5,
        },
        {
            name: "Ricardo Mendes",
            role: "Diretor Comercial, AutoPeças Brasil",
            content:
                "As campanhas de tráfego pago geraram um ROI impressionante. A equipe é extremamente profissional e sempre disponível para ajustar as estratégias conforme necessário.",
            rating: 5,
        },
    ]

    return (
        <section id="testimonials" className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-background via-card to-background" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-primary font-semibold text-sm uppercase tracking-wider">Depoimentos</span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-balance">
                        O que nossos <span className="text-primary">clientes</span> dizem
                    </h2>
                    <p className="text-xl text-muted-foreground text-pretty">
                        Histórias reais de transformação e sucesso de empresas que confiaram na Digital Zeta
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                    {testimonials.map((testimonial, index) => (
                        <Card
                        key={index}
                        className="p-6 bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 relative"
                        >
                        <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/20" />

                        <div className="flex gap-1 mb-4">
                            {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                            ))}
                        </div>

                        <p className="text-muted-foreground mb-6 text-pretty leading-relaxed">"{testimonial.content}"</p>

                        <div className="border-t border-border pt-4">
                            <p className="font-bold text-foreground">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                        </div>
                        </Card>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 border border-primary/20">
                        <Star className="w-5 h-5 fill-primary text-primary" />
                        <span className="font-semibold">4.9/5.0</span>
                        <span className="text-muted-foreground">• Baseado em 150+ avaliações</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
