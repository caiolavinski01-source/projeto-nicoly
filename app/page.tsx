import { About } from "@/components/site/about"
import { Closing, FloatingWhatsApp, SiteFooter } from "@/components/site/closing"
import { SiteHeader } from "@/components/site/header"
import { Hero } from "@/components/site/hero"
import { Manifesto } from "@/components/site/manifesto"
import { Motion } from "@/components/site/motion"
import { Clinic, Testimonials } from "@/components/site/optional-sections"
import { Location } from "@/components/site/location"
import { Results } from "@/components/site/results"
import { TreatmentBand, Treatments } from "@/components/site/treatments"
import { site } from "@/lib/site"

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: site.name,
  description: `${site.role} — ${site.specialty}`,
  areaServed: site.locations,
  sameAs: [site.instagram],
  image: site.portrait.src,
}

export default function Page() {
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-cocoa focus:px-4 focus:py-3 focus:text-ivory">
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo">
        {/* o hero fica fixo (sticky) e o Sobre mim (segunda dobra) desliza por cima dele */}
        <div className="relative">
          <Hero />
          <About />
        </div>
        <Results />
        <Location />
        <Manifesto />
        <TreatmentBand />
        <Treatments />
        <Clinic />
        <Testimonials />
        <Closing />
      </main>
      <SiteFooter />
      <FloatingWhatsApp />
      <Motion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}
