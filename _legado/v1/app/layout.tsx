import type { Metadata, Viewport } from "next"
import { Cormorant_Garamond, Manrope } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
})

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
})

const description = `${site.specialty} com a ${site.name}, ${site.role.toLowerCase()}. Atendimento em ${site.locations.join(" e ")}. Agende sua avaliação.`

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: `${site.name} — ${site.role} | ${site.locations.join(" e ")}`,
    template: `%s | ${site.name}`,
  },
  description,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description,
    images: [
      {
        url: "/images/nicoly/hero/nicoly-hero.png",
        width: 1084,
        height: 1443,
        alt: site.name,
      },
    ],
  },
}

export const viewport: Viewport = {
  themeColor: "#f8f5f0",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={cn("antialiased", cormorant.variable, manrope.variable)}
    >
      <body className="font-sans">
        {/* identidade é exclusivamente clara: tema fixo evita o atalho "d" do starter alternar para dark */}
        <ThemeProvider forcedTheme="light">{children}</ThemeProvider>
      </body>
    </html>
  )
}
