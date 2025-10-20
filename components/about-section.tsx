"use client"

import { Card } from "@/components/ui/card"
import { Target, TrendingUp, Users, Zap } from "lucide-react"

export function AboutSection() 
{
    const features = 
    [
        {
            icon: Zap,
            title: "Inovação Constante",
            description: "Utilizamos as mais recentes tecnologias de I.A e automação para otimizar seus resultados",
        },
        {
            icon: Target,
            title: "Foco em Resultados",
            description: "Estratégias personalizadas com foco em conversão e ROI mensurável",
        },
        {
            icon: TrendingUp,
            title: "Crescimento Escalável",
            description: "Soluções que crescem junto com seu negócio, sem limites",
        },
        {
            icon: Users,
            title: "Atendimento Humanizado",
            description: "Equipe especializada dedicada ao sucesso do seu projeto",
        },
    ]

    return (
        <section id="about" className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-background via-card to-background" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-primary font-semibold text-sm uppercase tracking-wider">Sobre Nós</span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-balance">
                        Sua parceira em <span className="text-primary">transformação digital</span>
                    </h2>
                    <p className="text-xl text-muted-foreground text-pretty">
                        A Digital Zeta é uma agência especializada em soluções digitais que combinam tecnologia de ponta com
                        estratégias comprovadas de marketing. Nossa missão é impulsionar o crescimento do seu negócio através da
                        inovação e excelência em atendimento.
                    </p>
                </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <Card key={index}
                            className="p-6 bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 group">
                            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                                <feature.icon className="w-7 h-7 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-muted-foreground text-pretty">{feature.description}</p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
