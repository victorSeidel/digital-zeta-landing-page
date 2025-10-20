"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Phone, Mail, MessageCircle } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,107,26,0.15),transparent_70%)]" />

      <div className="container mx-auto px-4 relative z-10">
        <Card className="max-w-5xl mx-auto p-12 bg-card/50 backdrop-blur-sm border-border">
          <div className="text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-balance">
              Pronto para <span className="text-primary">transformar</span> seu negócio?
            </h2>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Entre em contato agora e descubra como podemos alavancar seus resultados com nossas soluções digitais
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg h-14 px-8 group" asChild>
                <a href="https://wa.me/5535999546697" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Falar no WhatsApp
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="text-lg h-14 px-8 bg-transparent" asChild>
                <a href="tel:35999546697">
                  <Phone className="w-5 h-5 mr-2" />
                  (35) 99954-6697
                </a>
              </Button>
            </div>

            <div className="pt-8 border-t border-border">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  <span>(35) 99954-6697</span>
                </div>
                <div className="hidden sm:block w-px h-4 bg-border" />
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  <span>contato@digitalzeta.com.br</span>
                </div>
                <div className="hidden sm:block w-px h-4 bg-border" />
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-primary" />
                  <span>@digital_zeta_marketing</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
