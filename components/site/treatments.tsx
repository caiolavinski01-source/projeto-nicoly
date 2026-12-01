import Image from "next/image"

import { site } from "@/lib/site"
import { ArrowIcon, BookButton, Eyebrow, external, Lines } from "./ui"

/** Faixa tipográfica que corre com a rolagem (decorativa, oculta para leitores de tela). */
export function TreatmentBand() {
  const names = site.treatments.map((t) => t.name)
  return (
    <div aria-hidden="true" data-band className="relative z-10 overflow-hidden bg-cocoa py-10 lg:py-14">
      <div data-band-track className="display flex w-max items-center gap-10 text-[clamp(3rem,8vw,7.5rem)] leading-none whitespace-nowrap text-gold italic lg:gap-16">
        {[...names, ...names, ...names].map((n, i) => (
          <span key={i} className="flex items-center gap-10 lg:gap-16">
            {n}
            <span className="size-2 rotate-45 bg-gold/60 lg:size-3" />
          </span>
        ))}
      </div>
    </div>
  )
}

export function Treatments() {
  return (
    <section id="tratamentos" data-section aria-labelledby="tratamentos-title" className="relative z-10 bg-ivory">
      <div className="wrap min-h-svh py-24 lg:py-32">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Tratamentos</Eyebrow>
            <h2 id="tratamentos-title" className="display mt-8 text-[clamp(2.6rem,5vw,5rem)] leading-[0.98]">
              <Lines lines={["Do rosto", <em key="e">ao corpo.</em>]} />
            </h2>
          </div>
          <div data-fade className="hidden lg:block">
            <BookButton tone="dark" />
          </div>
        </div>

        <ol className="mt-14 border-b border-hair lg:mt-20">
          {site.treatments.map((t, i) => (
            <li key={t.name} data-row className="border-t border-hair">
              <a
                href={site.whatsapp}
                {...external}
                className="t-row -mx-4 grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-3 px-4 py-6 md:grid-cols-[5rem_1fr_auto] lg:-mx-6 lg:px-6 lg:py-8"
              >
                <span className="label text-[0.64rem] text-gold-ink">{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0">
                  <span className="t-name display block text-[clamp(1.9rem,4.8vw,4.6rem)] leading-[1.02] text-cocoa">{t.name}</span>
                  {t.description && <span className="mt-2 block max-w-[46ch] text-sm font-light text-stone">{t.description}</span>}
                  <span className="sr-only"> — agendar consulta pelo WhatsApp</span>
                </span>
                {t.photo ? (
                  <span className="relative block aspect-[4/5] w-20 overflow-hidden md:w-28">
                    <Image src={t.photo.src} alt={t.photo.alt} fill sizes="112px" className="object-cover" />
                  </span>
                ) : (
                  <span className="t-arrow flex size-11 items-center justify-center rounded-full border md:size-14" aria-hidden="true">
                    <ArrowIcon className="size-4" />
                  </span>
                )}
              </a>
            </li>
          ))}
        </ol>

        <div data-fade className="mt-12 lg:hidden">
          <BookButton tone="dark" className="w-full" />
        </div>
      </div>
    </section>
  )
}
