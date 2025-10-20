"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"

const teamMembers = 
[
    {
        id: 1,
        name: "José Miguel Vieira",
        role: "Empresário",
        skills: ["Empresário", "Especialista em E-commerce", "Consultor Empresarial"],
        image: "josé-miguel.jpeg",
        color: "from-cyan-500 to-blue-600",
        borderColor: "border-cyan-500",
    },
    {
        id: 2,
        name: 'Rodrigo "Digo" Gonçalves',
        role: "Gestor de Tráfego",
        skills: ["Especialista em I.A", "Social Media", "Designer Digital"],
        image: "rodrigo.jpeg",
        color: "from-orange-500 to-orange-600",
        borderColor: "border-orange-500",
    },
    {
        id: 3,
        name: "Victor Seidel",
        role: "Desenvolvedor",
        skills: ["Desenvolvimento Web", "Design de Interfaces", "UX/UI"],
        image: "",
        color: "from-purple-500 to-purple-600",
        borderColor: "border-purple-500",
    },
    {
        id: 4,
        name: "ZETA v3.0",
        role: "Agente I.A",
        skills: [ "Agente I.A Especialista em Atendimento", "Especialista em Análise de Dados", "Não fica doente nem sai de férias",],
        image: "zeta.jpeg",
        color: "from-primary to-accent",
        borderColor: "border-primary",
        isAI: true,
    },
]

export function TeamSection() 
{
    const [selectedIndex, setSelectedIndex] = useState(0)
    const [isAutoRotating, setIsAutoRotating] = useState(true)

    useEffect(() => 
    {
        if (!isAutoRotating) return

        const interval = setInterval(() => { setSelectedIndex((prev) => (prev + 1) % teamMembers.length) }, 4000)

        return () => clearInterval(interval)
    }, [isAutoRotating])

    const handleSelect = (index: number) => 
    {
        setSelectedIndex(index)
        setIsAutoRotating(false)
        setTimeout(() => setIsAutoRotating(true), 10000)
    }

    const getCharacterStyle = (index: number, isMobile = false, isTablet = false) => 
    {
        const diff = index - selectedIndex
        const totalMembers = teamMembers.length

        let normalizedDiff = diff
        if (Math.abs(diff) > totalMembers / 2) { normalizedDiff = diff > 0 ? diff - totalMembers : diff + totalMembers }

        if (isMobile) {
        if (normalizedDiff === 0) {
            return {
            transform: "translateX(0%) scale(1)",
            opacity: 1,
            zIndex: 50,
            filter: "brightness(1.2)",
            }
        } else if (normalizedDiff === -1) {
            return {
            transform: "translateX(-110%) scale(0.65)",
            opacity: 0.5,
            zIndex: 30,
            filter: "brightness(0.7)",
            }
        } else if (normalizedDiff === 1) {
            return {
            transform: "translateX(110%) scale(0.65)",
            opacity: 0.5,
            zIndex: 30,
            filter: "brightness(0.7)",
            }
        } else {
            return {
            transform: "translateX(200%) scale(0.4)",
            opacity: 0,
            zIndex: 10,
            filter: "brightness(0.5)",
            }
        }
        }

        if (isTablet) {
            if (normalizedDiff === 0) {
                return {
                transform: "translateX(0%) scale(1.1) translateZ(0px)",
                opacity: 1,
                zIndex: 50,
                filter: "brightness(1.2)",
                }
            } else if (normalizedDiff === -1) {
                return {
                transform: "translateX(-115%) scale(0.7) translateZ(-80px) rotateY(20deg)",
                opacity: 0.6,
                zIndex: 30,
                filter: "brightness(0.7)",
                }
            } else if (normalizedDiff === 1) {
                return {
                transform: "translateX(115%) scale(0.7) translateZ(-80px) rotateY(-20deg)",
                opacity: 0.6,
                zIndex: 30,
                filter: "brightness(0.7)",
                }
            } else if (normalizedDiff === -2) {
                return {
                transform: "translateX(-190%) scale(0.5) translateZ(-150px) rotateY(30deg)",
                opacity: 0.3,
                zIndex: 10,
                filter: "brightness(0.5)",
                }
            } else {
                return {
                transform: "translateX(190%) scale(0.5) translateZ(-150px) rotateY(-30deg)",
                opacity: 0.3,
                zIndex: 10,
                filter: "brightness(0.5)",
                }
            }
        }

        if (normalizedDiff === 0) {
            return {
                transform: "translateX(0%) scale(1.2) translateZ(0px)",
                opacity: 1,
                zIndex: 50,
                filter: "brightness(1.2)",
            }
        } 
        else if (normalizedDiff === -1) {
            return {
                transform: "translateX(-120%) scale(0.75) translateZ(-100px) rotateY(25deg)",
                opacity: 0.6,
                zIndex: 30,
                filter: "brightness(0.7)",
            }
        } 
        else if (normalizedDiff === 1) {
            return {
                transform: "translateX(120%) scale(0.75) translateZ(-100px) rotateY(-25deg)",
                opacity: 0.6,
                zIndex: 30,
                filter: "brightness(0.7)",
            }
        } 
        else if (normalizedDiff === -2) {
            return {
                transform: "translateX(-200%) scale(0.5) translateZ(-200px) rotateY(35deg)",
                opacity: 0.3,
                zIndex: 10,
                filter: "brightness(0.5)",
            }
        } 
        else {
            return {
                transform: "translateX(200%) scale(0.5) translateZ(-200px) rotateY(-35deg)",
                opacity: 0.3,
                zIndex: 10,
                filter: "brightness(0.5)",
            }
        }
    }

    const selectedMember = teamMembers[selectedIndex];

    useEffect(() => 
    {
        let startX = 0;
        let startY = 0;
        let isTouching = false;

        const handleTouchStart = (e: TouchEvent) => 
        {
            isTouching = true;
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        }

        const handleTouchMove = (e: TouchEvent) => 
        {
            if (!isTouching) return;

            const diffX = e.touches[0].clientX - startX;
            const diffY = e.touches[0].clientY - startY;

            if (Math.abs(diffX) > Math.abs(diffY)) 
            {
                if (diffX > 50) 
                {
                    handleSelect((selectedIndex - 1 + teamMembers.length) % teamMembers.length);
                    isTouching = false;
                } 
                else if (diffX < -50) 
                {
                    handleSelect((selectedIndex + 1) % teamMembers.length);
                    isTouching = false;
                }
            }
        }

        const handleTouchEnd = () => { isTouching = false }

        window.addEventListener("touchstart", handleTouchStart, { passive: true });
        window.addEventListener("touchmove", handleTouchMove, { passive: true });
        window.addEventListener("touchend", handleTouchEnd);

        return () => {
            window.removeEventListener("touchstart", handleTouchStart);
            window.removeEventListener("touchmove", handleTouchMove);
            window.removeEventListener("touchend", handleTouchEnd);
        }
    }, [selectedIndex])

    return (
        <section id="team"
            className="py-12 md:py-20 lg:py-24 relative overflow-hidden bg-gradient-to-b from-background via-background/95 to-background">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0a0a0a_1px,transparent_1px),linear-gradient(to_bottom,#0a0a0a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-8 md:mb-12 lg:mb-16">
                <span className="text-primary font-bold text-xs md:text-sm uppercase tracking-widest inline-block px-3 md:px-4 py-1.5 md:py-2 bg-primary/10 border border-primary/30 rounded-full mb-3 md:mb-4">
                    ⚡ Selecione seu Especialista
                </span>
                <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mt-3 md:mt-4 mb-4 md:mb-6 text-balance">
                    Escolha seu <span className="text-primary">Player</span>
                </h2>
                <p className="text-base md:text-lg text-muted-foreground text-pretty px-4">
                    Uma equipe multidisciplinar pronta para levar seu negócio ao próximo nível
                </p>
                </div>

                <div className="max-w-7xl mx-auto mb-8 md:mb-12 lg:mb-16">
                    {/* Mobile view */}
                    <div className="md:hidden" style={{ perspective: "1000px" }}>
                        <div className="relative h-[400px] flex items-center justify-center">
                        {teamMembers.map((member, index) => {
                            const style = getCharacterStyle(index, true, false)
                            const isSelected = selectedIndex === index

                            return (
                            <button
                                key={member.id}
                                onClick={() => handleSelect(index)}
                                className="absolute transition-all duration-700 ease-out cursor-pointer"
                                style={{
                                transform: style.transform,
                                opacity: style.opacity,
                                zIndex: style.zIndex,
                                filter: style.filter,
                                }}
                            >
                                <Card
                                className={`relative overflow-hidden border-2 md:border-4 transition-all duration-500 ${
                                    isSelected ? `${member.borderColor} shadow-2xl shadow-primary/40` : "border-border/30"
                                } bg-gradient-to-br ${member.color} backdrop-blur-sm`}
                                style={{ width: "200px", height: "300px" }}
                                >
                                <div className="relative w-full h-full">
                                    <img
                                    src={member.image || "/placeholder.svg"}
                                    alt={member.name}
                                    className='w-full h-full object-cover'
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />

                                    <div className="absolute bottom-0 left-0 right-0 p-3 space-y-1">
                                    <div
                                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold mb-1 ${
                                        isSelected ? "bg-primary text-primary-foreground" : "bg-background/80 text-foreground"
                                        }`}
                                    >
                                        {member.role}
                                    </div>
                                    <h3 className="text-sm font-bold text-balance leading-tight">{member.name}</h3>
                                    </div>
                                </div>
                                </Card>
                            </button>
                            )
                        })}
                        </div>
                    </div>

                    {/* Tablet view */}
                    <div className="hidden md:block lg:hidden" style={{ perspective: "1500px" }}>
                        <div className="relative h-[500px] flex items-center justify-center">
                        {teamMembers.map((member, index) => {
                            const style = getCharacterStyle(index, false, true)
                            const isSelected = selectedIndex === index

                            return (
                            <button
                                key={member.id}
                                onClick={() => handleSelect(index)}
                                className="absolute transition-all duration-700 ease-out cursor-pointer"
                                style={{
                                transform: style.transform,
                                opacity: style.opacity,
                                zIndex: style.zIndex,
                                filter: style.filter,
                                }}
                            >
                                <Card
                                className={`relative overflow-hidden border-3 transition-all duration-500 ${
                                    isSelected ? `${member.borderColor} shadow-2xl shadow-primary/40` : "border-border/30"
                                } bg-gradient-to-br ${member.color} backdrop-blur-sm`}
                                style={{ width: "260px", height: "390px" }}
                                >
                                <div className="relative w-full h-full">
                                    <img
                                    src={member.image || "/placeholder.svg"}
                                    alt={member.name}
                                    className='w-full h-full object-cover'
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />

                                    <div className="absolute bottom-0 left-0 right-0 p-4 space-y-1.5">
                                    <div
                                        className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold mb-1.5 ${
                                        isSelected ? "bg-primary text-primary-foreground" : "bg-background/80 text-foreground"
                                        }`}
                                    >
                                        {member.role}
                                    </div>
                                    <h3 className="text-lg font-bold text-balance leading-tight">{member.name}</h3>
                                    </div>
                                </div>
                                </Card>
                            </button>
                            )
                        })}
                        </div>
                    </div>

                    {/* Desktop view */}
                    <div className="hidden lg:block" style={{ perspective: "2000px" }}>
                        <div className="relative h-[600px] flex items-center justify-center">
                            {teamMembers.map((member, index) => 
                            {
                                const style = getCharacterStyle(index, false, false)
                                const isSelected = selectedIndex === index

                                return (
                                    <button key={member.id} onClick={() => handleSelect(index)}
                                        className="absolute transition-all duration-700 ease-out cursor-pointer"
                                            style={{ transform: style.transform, opacity: style.opacity, zIndex: style.zIndex, filter: style.filter }}>

                                        <Card style={{ width: "320px", height: "480px" }} className={`relative overflow-hidden p-0 border-4 transition-all duration-500 
                                                ${isSelected ? `${member.borderColor} shadow-2xl shadow-primary/40` 
                                                    : "border-border/30"} bg-gradient-to-br ${member.color} backdrop-blur-sm`} >

                                            <div className="relative w-full h-full">
                                                <img src={member.image} alt={member.name} className='w-full h-full object-cover'/>
                                                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />

                                                <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2">
                                                    <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 
                                                            ${isSelected ? `bg-gradient-to-br ${member.color} text-primary-foreground` : "bg-background/80 text-foreground"}`}>
                                                        {member.role}
                                                    </div>
                                                    <h3 className="text-xl font-bold text-balance leading-tight">{member.name}</h3>
                                                </div>
                                            </div>
                                        </Card>
                                    </button>
                                )
                            })}
                        </div>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto px-2 md:px-0">
                    <Card className="bg-gradient-to-br from-background/80 to-background/60 backdrop-blur-xl border-2 border-primary/30 p-4 md:p-6 lg:p-8">
                        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                        <div>
                            <h3 className="text-2xl md:text-3xl font-bold mb-2">{selectedMember.name}</h3>
                            <p className="text-primary font-semibold mb-4 md:mb-6">{selectedMember.role}</p>

                            {selectedMember.isAI && (
                                <div className="mb-4 md:mb-6 p-3 md:p-4 bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/40 rounded-lg">
                                    <p className="text-xs md:text-sm font-bold text-primary">⚡ Especial: Disponibilidade 24/7</p>
                                </div>
                            )}
                        </div>

                        <div>
                            <p className="text-xs md:text-sm font-bold text-muted-foreground uppercase tracking-wider mb-3 md:mb-4">
                                Habilidades Especiais
                            </p>
                            <div className="space-y-2 md:space-y-3">
                                {selectedMember.skills.map((skill, idx) => (
                                    <div key={idx}
                                        className="flex items-center gap-2 md:gap-3 p-2 md:p-3 bg-background/50 rounded-lg border border-border/50 
                                            hover:border-primary/50 transition-colors group">
                                        <div className="w-2 h-2 bg-primary rounded-full animate-pulse flex-shrink-0" />
                                        <span className="text-xs md:text-sm group-hover:text-primary transition-colors">{skill}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        </div>
                    </Card>
                </div>

                <div className="flex justify-center items-center gap-2 md:gap-3 mt-8 md:mt-12">
                    {teamMembers.map((member, index) => (
                        <button key={member.id} onClick={() => handleSelect(index)}
                            className={`transition-all duration-300 
                                ${selectedIndex === index ? "w-8 md:w-12 h-2 md:h-3 bg-primary" : "w-2 md:w-3 h-2 md:h-3 bg-muted-foreground/30 hover:bg-muted-foreground/60"} 
                                    rounded-full`} aria-label={`Selecionar ${member.name}`}/>
                    ))}
                </div>
            </div>
        </section>
    )
}
