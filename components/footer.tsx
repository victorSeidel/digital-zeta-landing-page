"use client"

import { Facebook, Instagram, Linkedin, Mail, Phone } from "lucide-react"
import Image from "next/image"

export function Footer() 
{
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-card/50 border-t border-border">
            <div className="container mx-auto px-4 py-12">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">

                    {/* Logo and Description */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <Image src="logo-nome.png" alt="Logo Digital Zeta" width={300} height={300} />
                        </div>

                        <p className="text-sm text-muted-foreground text-pretty">
                            Marketing e Soluções Digitais para transformar seu negócio com tecnologia e inovação.
                        </p>

                        <div className="flex gap-3">
                        <a
                            href="https://instagram.com/digital_zeta_marketing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                        >
                            <Instagram className="w-5 h-5 text-primary" />
                        </a>
                        <a
                            href="#"
                            className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                        >
                            <Facebook className="w-5 h-5 text-primary" />
                        </a>
                        <a
                            href="#"
                            className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                        >
                            <Linkedin className="w-5 h-5 text-primary" />
                        </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-bold mb-4">Links Rápidos</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>
                            <a href="#hero" className="hover:text-primary transition-colors">
                            Início
                            </a>
                        </li>
                        <li>
                            <a href="#about" className="hover:text-primary transition-colors">
                            Sobre Nós
                            </a>
                        </li>
                        <li>
                            <a href="#method" className="hover:text-primary transition-colors">
                            Nosso Método
                            </a>
                        </li>
                        <li>
                            <a href="#services" className="hover:text-primary transition-colors">
                            Serviços
                            </a>
                        </li>
                        <li>
                            <a href="#team" className="hover:text-primary transition-colors">
                            Equipe
                            </a>
                        </li>
                        <li>
                            <a href="#testimonials" className="hover:text-primary transition-colors">
                            Depoimentos
                            </a>
                        </li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="font-bold mb-4">Serviços</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>Agentes I.A</li>
                        <li>Tráfego Pago</li>
                        <li>Branding</li>
                        <li>Tráfego Orgânico</li>
                        <li>Consultorias</li>
                        <li>E-commerce</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-bold mb-4">Contato</h3>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                        <li className="flex items-start gap-2">
                            <Phone className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <a href="tel:35999546697" className="hover:text-primary transition-colors">
                            (35) 99954-6697
                            </a>
                        </li>
                        <li className="flex items-start gap-2">
                            <Mail className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <a href="mailto:contato@digitalzeta.com.br" className="hover:text-primary transition-colors">
                            contato@digitalzeta.com.br
                            </a>
                        </li>
                        <li className="flex items-start gap-2">
                            <Instagram className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <a
                            href="https://instagram.com/digital_zeta_marketing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-primary transition-colors"
                            >
                            @digital_zeta_marketing
                            </a>
                        </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
                <p>© {currentYear} Digital Zeta. Todos os direitos reservados.</p>
                <p className="mt-2">Marketing e Soluções Digitais</p>
                </div>
            </div>
        </footer>
    )
}
