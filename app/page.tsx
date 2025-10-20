import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { MethodSection } from "@/components/method-section"
import { ServicesSection } from "@/components/services-section"
import { TeamSection } from "@/components/team-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() 
{
    return (
        <main className="min-h-screen">
            <Header />
            <HeroSection />
            <AboutSection />
            <MethodSection />
            <ServicesSection />
            <TeamSection />
            <TestimonialsSection />
            <CTASection />
            <Footer />
        </main>
    )
}
