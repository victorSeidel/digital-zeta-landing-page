"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Image from "next/image"

export function Header() 
{
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    useEffect(() => 
    {
        const handleScroll = () => { setIsScrolled(window.scrollY > 20) }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const navItems = 
    [
        { label: "Início", href: "#hero" },
        { label: "Sobre", href: "#about" },
        { label: "Método", href: "#method" },
        { label: "Serviços", href: "#services" },
        { label: "Equipe", href: "#team" },
        { label: "Depoimentos", href: "#testimonials" },
    ]

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 
            ${isScrolled ? "bg-background/95 backdrop-blur-md border-b border-border" : "bg-transparent"}`}>

            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-20">
                    <a href="#hero" className="flex items-center gap-3">
                        <Image src="logo-nome.png" alt="Logo Digital Zeta" width={250} height={250} />
                    </a>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navItems.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="text-foreground/80 hover:text-primary transition-colors font-medium"
                        >
                            {item.label}
                        </a>
                        ))}
                    </nav>

                    <div className="hidden md:flex items-center gap-4">
                        <Button variant="outline" size="lg" asChild>
                        <a href="tel:35999546697">Ligar Agora</a>
                        </Button>
                        <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
                        <a href="https://wa.me/5535999546697" target="_blank" rel="noopener noreferrer">
                            WhatsApp
                        </a>
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden text-foreground cursor-pointer" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                <div className="md:hidden p-6 border-t border-border bg-black">
                    <nav className="flex flex-col gap-4">
                        {navItems.map((item) => (
                            <a key={item.href} href={item.href} onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-foreground/80 hover:text-primary transition-colors font-medium py-2">
                                {item.label}
                            </a>
                        ))}
                        <div className="flex flex-col gap-3 mt-4">
                            <Button variant="outline" size="lg" asChild>
                                <a href="tel:35999546697">Ligar Agora</a>
                            </Button>
                            <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
                                <a href="https://wa.me/5535999546697" target="_blank" rel="noopener noreferrer">
                                    WhatsApp
                                </a>
                            </Button>
                        </div>
                    </nav>
                </div>
                )}
            </div>
        </header>
    )
}
