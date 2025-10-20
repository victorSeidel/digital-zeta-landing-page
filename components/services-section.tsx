"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function ServicesSection() 
{
    const services = [
        {
            title: "Agentes I.A",
            description: "Criação, implementação, aprimoramento e manutenção de agentes I.A para atendimento automático inteligente no WhatsApp",
            image: "serviço-1.jpeg",
            features: 
            [
                "Atendimento 24/7 automatizado",
                "Integração com WhatsApp",
                "Respostas personalizadas",
                "Análise de dados em tempo real",
            ],
        },
        {
            title: "Tráfego Pago",
            description: "Gestão completa de campanhas pagas para alavancar vendas, presença nas redes sociais e aplicação de funis de venda",
            image: "serviço-2.jpeg",
            features: 
            [
                "Meta ADS & Google ADS",
                "TikTok ADS",
                "Shopee ADS",
                "Criação de páginas de venda",
            ],
        },
        {
            title: "Branding e Tráfego Orgânico",
            description: "Criação e reformulação de identidade de marca, criação de posts para redes sociais seguindo métricas e paleta de cores adequadas",
            image: "serviço-3.jpeg",
            features: 
            [
                "Identidade visual completa",
                "Posts para redes sociais",
                "Estratégia de conteúdo",
                "Análise de métricas",
            ],
        },
        {
            title: "Consultorias",
            description: "Consultorias especializadas para alinhar e aprimorar sua presença no mundo digital, setor de marketing e comercial e e-commerce",
            image: "serviço-4.jpeg",
            features: 
            [
                "Análise de presença digital",
                "Otimização de marketing",
                "Estratégias comerciais",
                "Consultoria em e-commerce",
            ],
        },
    ]

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/50 to-background" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Nossos Serviços</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-balance">
            Soluções <span className="text-primary">sob medida</span> para seu negócio
          </h2>
          <p className="text-xl text-muted-foreground text-pretty">
            Oferecemos um portfólio completo de serviços digitais para transformar sua presença online e multiplicar
            seus resultados
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group overflow-hidden bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 hover:scale-[1.02]"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  width={300}
                  height={200}
                  className="w-full h-full group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-muted-foreground mb-6 text-pretty">{service.description}</p>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button className="w-full bg-primary hover:bg-primary/90 group/btn" asChild>
                  <a href="https://wa.me/5535999546697" target="_blank" rel="noopener noreferrer">
                    Solicitar Orçamento
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
