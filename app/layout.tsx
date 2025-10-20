import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = 
{
    title: "Digital Zeta - Marketing e Soluções Digitais",
    description: "Agência especializada em Agentes I.A, Tráfego Pago, Branding e Consultorias para transformar seu negócio digital",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) 
{
    return (
        <html lang="pt-BR">
            <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
                <Suspense fallback={null}>{children}</Suspense>
                <Analytics />
            </body>
        </html>
    )
}
