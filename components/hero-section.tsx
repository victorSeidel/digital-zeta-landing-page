"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function HeroSection() 
{
    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,107,26,0.1),transparent_50%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(100,181,246,0.1),transparent_50%)]" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-5xl mx-auto">
                    <div className="space-y-8 text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                            <Sparkles className="w-4 h-4 text-primary" />
                            <span className="text-sm font-medium text-primary">Marketing e Soluções Digitais</span>
                        </div>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-balance">
                            Transforme seu <span className="text-primary">negócio digital</span> com{" "}
                            <span className="text-accent">inteligência</span>
                        </h1>

                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
                            Especialistas em Agentes I.A, Tráfego Pago, Branding e Consultorias para alavancar suas vendas e presença digital
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg h-14 px-8 group">
                                <a href="#services" className="flex items-center gap-2">
                                    Nossos Serviços
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </a>
                            </Button>
                            <Button size="lg" variant="outline" className="text-lg h-14 px-8 bg-transparent" asChild>
                                <a href="https://wa.me/5535999546697" target="_blank" rel="noopener noreferrer">
                                    Falar com Especialista
                                </a>
                            </Button>
                        </div>

                        <div className="flex items-center gap-8 justify-center pt-8">
                        <div>
                            <p className="text-3xl font-bold text-primary">+500</p>
                            <p className="text-sm text-muted-foreground">Clientes Atendidos</p>
                        </div>
                        <div className="h-12 w-px bg-border" />
                        <div>
                            <p className="text-3xl font-bold text-accent">98%</p>
                            <p className="text-sm text-muted-foreground">Satisfação</p>
                        </div>
                        <div className="h-12 w-px bg-border" />
                        <div>
                            <p className="text-3xl font-bold text-primary">24/7</p>
                            <p className="text-sm text-muted-foreground">Suporte I.A</p>
                        </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
