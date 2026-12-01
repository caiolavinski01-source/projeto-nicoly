import Image from "next/image"

import { Badge } from "@/components/ui/badge"
import { site } from "@/lib/site"
import { Eyebrow, Lines } from "./ui"

// Seções que só aparecem quando houver material real e autorizado em lib/site.ts.

export function Results() {
  if (!site.results.length) return null
  return (
    <section id="resultados" data-section aria-labelledby="resultados-title" className="relative z-10 bg-ivory">
      <div className="wrap min-h-svh py-24 lg:py-32">
        <Eyebrow>Resultados</Eyebrow>
        <h2 id="resultados-title" className="display mt-8 text-[clamp(2.4rem,4.4vw,4.4rem)] leading-[1.02]">
          <Lines lines={["Resultados reais,", <em key="e">com discrição.</em>]} />
        </h2>
        <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {site.results.map((r) => (
            <li key={r.treatment + r.before.src} data-row>
              <div className="grid grid-cols-2 gap-2">
                {[
                  ["Antes", r.before],
                  ["Depois", r.after],
                ].map(([tag, photo]) => {
                  const ph = photo as typeof r.before
                  return (
                    <div key={tag as string} className="relative aspect-[4/5] overflow-hidden bg-nude">
                      <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
                      <Badge className="label absolute top-3 left-3 h-6 rounded-full bg-ivory/90 px-3 text-[0.56rem] text-cocoa">{tag as string}</Badge>
                    </div>
                  )
                })}
              </div>
              <p className="display mt-4 text-2xl">{r.treatment}</p>
            </li>
          ))}
        </ul>
        <p className="mt-14 max-w-[60ch] text-sm font-light text-stone">
          Imagens publicadas com autorização das pacientes. Os resultados variam de pessoa para pessoa.
        </p>
      </div>
    </section>
  )
}

export function Clinic() {
  const photos = site.clinicPhotos
  if (!photos.length) return null
  const [first, ...rest] = photos
  return (
    <section id="consultorio" data-section aria-labelledby="consultorio-title" className="relative z-10 bg-nude">
      <div className="wrap grid min-h-svh items-start gap-12 py-24 lg:grid-cols-12 lg:gap-8 lg:py-32">
        <div className="lg:sticky lg:top-32 lg:col-span-4">
          <Eyebrow>O consultório</Eyebrow>
          <h2 id="consultorio-title" className="display mt-8 text-[clamp(2.4rem,4.4vw,4.4rem)] leading-[1.02]">
            <Lines lines={["Um espaço", <em key="e">para o seu cuidado.</em>]} />
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:col-span-8 lg:gap-4">
          <div data-media className="zoom-frame relative col-span-2 aspect-[16/10] overflow-hidden">
            <Image src={first.src} alt={first.alt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          </div>
          {rest.slice(0, 2).map((ph) => (
            <div key={ph.src} data-media className="zoom-frame relative aspect-[4/3] overflow-hidden">
              <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Testimonials() {
  if (!site.testimonials.length) return null
  return (
    <section id="depoimentos" data-section aria-labelledby="depoimentos-title" className="relative z-10 bg-ivory">
      <div className="wrap flex min-h-svh flex-col justify-center py-24 lg:py-32">
        <Eyebrow>Depoimentos</Eyebrow>
        <h2 id="depoimentos-title" className="display mt-8 text-[clamp(2.4rem,4.4vw,4.4rem)] leading-[1.02]">
          <Lines lines={["Nas palavras", <em key="e">de quem se cuida.</em>]} />
        </h2>
        <ul className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {site.testimonials.map((t) => (
            <li key={t.author} data-row className="border-t border-hair pt-7">
              <blockquote className="display text-[1.6rem] leading-snug">“{t.quote}”</blockquote>
              <p className="label mt-6 text-[0.62rem] text-gold-ink">{t.author}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
