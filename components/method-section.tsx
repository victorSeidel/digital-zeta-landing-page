"use client"

import { Card } from "@/components/ui/card"
import { MapPin, Target, DollarSign, Heart, MessageSquare, Presentation, Flame, Snowflake } from "lucide-react"

export function MethodSection() 
{
    const hotSteps = 
    [
        {
            icon: MapPin,
            title: "Localização",
            description: "Identificamos leads quentes já interessados nos seus produtos/serviços",
            color: "text-primary",
        },
        {
            icon: Target,
            title: "Captação",
            description: "Atraímos o público certo através de estratégias direcionadas",
            color: "text-primary",
        },
    ]

    const coldSteps =
    [
        {
            icon: Heart,
            title: "Fidelização",
            description: "Criamos relacionamento duradouro com seus clientes",
            color: "text-accent",
        },
        {
            icon: MessageSquare,
            title: "Convencimento",
            description: "Educamos leads frios sobre o valor da sua solução",
            color: "text-accent",
        },
        {
            icon: Presentation,
            title: "Apresentação",
            description: "Mostramos sua marca para novos públicos estratégicos",
            color: "text-accent",
        },
    ]

    return (
        <section id="method" className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-6xl mx-auto mb-16">
                    <span className="text-primary font-semibold text-sm uppercase tracking-wider">Nosso Método</span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-balance">
                        Método Ampulheta <span className="text-primary">Quente</span> e <span className="text-accent">Fria</span>
                    </h2>
                    <p className="text-xl text-muted-foreground text-pretty">
                        Nossa metodologia exclusiva trabalha simultaneamente com leads quentes (prontos para comprar) e leads frios
                        (que precisam ser educados), maximizando seus resultados em todas as etapas do funil.
                    </p>
                </div>

                {/* Estrutura da ampulheta */}
                <div className="flex flex-col items-center gap-6 max-w-3xl mx-auto relative">

                    {/* Topo (Leads Quentes) */}
                    <div className="text-center mb-4">
                        <h3 className="text-3xl font-bold text-primary flex items-center justify-center">
                        Leads Quentes <Flame className="ml-2" />
                        </h3>
                        <p className="text-muted-foreground">
                        Já têm interesse nos serviços/produtos que você oferece
                        </p>
                    </div>

                    {/* Camadas de cima (estreitando) */}
                    {hotSteps.map((step, i) => (
                        <div key={i} className='flex justify-center' style={{ width: `${80 - ((i + 1) * 10)}%` }} >
                            <Card className="p-6 w-full max-w-lg bg-card/50 backdrop-blur-sm border border-primary/40 hover:border-primary/60 transition-all duration-300">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                                        <step.icon className={`w-6 h-6 ${step.color}`} />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                                        <p className="text-muted-foreground">{step.description}</p>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    ))}

                    {/* Centro */}
                    <div className="w-full flex flex-col md:flex-row justify-center items-stretch gap-4 relative">
                        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-300 -z-10"/>
                         
                        <Card className="flex-1 p-6 border border-accent/40 flex flex-col justify-center items-center text-center">
                            <h4 className="text-xl font-bold">Apresentação de novos produtos/serviços</h4>
                        </Card>

                        <Card className="flex-1 p-6 border border-green-500/40 flex flex-col justify-center items-center text-center">
                            <h4 className="text-xl font-bold text-green-500">Conversão</h4>
                        </Card>
                        
                        <Card className="flex-1 p-6 border border-primary/40 flex flex-col justify-center items-center text-center">
                            <h4 className="text-xl font-bold">Retenção e recorrência</h4>
                        </Card>
                    </div>

                    {/* Base (Leads Frios – expandindo) */}
                    {coldSteps.map((step, i) => (
                        <div key={i} className='flex justify-center' style={{ width: `${40 + ((i + 1) * 10)}%` }} >
                        <Card className="p-6 w-full max-w-lg bg-card/50 backdrop-blur-sm border border-accent/40 hover:border-accent/60 transition-all duration-300">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                                    <step.icon className={`w-6 h-6 ${step.color}`} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold mb-2">{step.title}</h4>
                                    <p className="text-muted-foreground">{step.description}</p>
                                </div>
                            </div>
                        </Card>
                        </div>
                    ))}

                    {/* Rodapé */}
                    <div className="text-center mt-4">
                        <h3 className="text-3xl font-bold text-accent flex items-center justify-center">
                        Leads Frios <Snowflake className="ml-2" />
                        </h3>
                        <p className="text-muted-foreground">
                        Não estão buscando diretamente os seus produtos e serviços
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
