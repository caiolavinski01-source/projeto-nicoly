import type { Metadata, Viewport } from "next"
import { Instrument_Serif, Jost } from "next/font/google"

import "./globals.css"
import { site } from "@/lib/site"

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
})

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
})

const title = `${site.name} — ${site.role} | ${site.locations.join(" e ")}`
const description = `${site.specialty} com a ${site.name}, ${site.role.toLowerCase()}. Atendimento em ${site.locations.join(" e ")}. Agende sua consulta pelo WhatsApp.`

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    title,
    description,
    images: [{ url: site.portrait.src, width: site.portrait.width, height: site.portrait.height, alt: site.portrait.alt }],
  },
}

export const viewport: Viewport = {
  themeColor: "#261b14",
}

// Marca <html class="js"> antes da primeira pintura para a entrada do hero não piscar.
// Sem JS ou com movimento reduzido, nada fica oculto; se o JS atrasar, o conteúdo aparece em 3,5 s.
const bootScript = `(function(d){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('js');setTimeout(function(){if(!d.classList.contains('intro-run'))d.classList.remove('js')},3500)})(document.documentElement)`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${instrument.variable} ${jost.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="bg-ivory font-sans text-cocoa">{children}</body>
    </html>
  )
}
