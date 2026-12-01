import Image from "next/image"

import { site } from "@/lib/site"
import { Eyebrow, ExternalLink, Lines } from "./ui"

export function About() {
  // até chegar uma segunda fotografia (site.aboutPhoto), usa um recorte mais fechado do retrato
  const photo = site.aboutPhoto ?? site.portrait
  const facts: [string, React.ReactNode][] = [
    ["Atendimento", site.locations.map((l) => <span key={l} className="block">{l}</span>)],
    [
      "Instagram",
      <ExternalLink key="ig" href={site.instagram} className="link-line -my-3">
        {site.instagramHandle}
      </ExternalLink>,
    ],
    ...(site.registry ? ([["Registro", site.registry]] as [string, string][]) : []),
  ]

  return (
    <section id="sobre" data-section aria-labelledby="sobre-title" className="relative z-10 bg-ivory">
      <div className="wrap grid min-h-svh items-center gap-14 py-24 lg:grid-cols-12 lg:gap-8 lg:py-28">
        <div className="relative order-last mr-4 lg:order-none lg:col-span-5 lg:mr-0">
          <span data-frame aria-hidden="true" className="absolute top-4 -right-4 -bottom-4 left-4 border border-gold/70 lg:top-6 lg:-right-6 lg:-bottom-6 lg:left-6" />
          <div data-media className="relative aspect-[4/5] overflow-hidden bg-nude">
            <div data-drift className="absolute inset-x-0 -top-[8%] -bottom-[8%]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className={site.aboutPhoto ? "object-cover" : "scale-[1.22] object-cover object-[52%_34%]"}
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <Eyebrow>Sobre</Eyebrow>
          <h2 id="sobre-title" className="display mt-8 text-[clamp(2.6rem,5vw,5rem)] leading-[0.98]">
            <Lines lines={["Biomédica esteta,", <em key="e">dedicada ao</em>, "rejuvenescimento."]} />
          </h2>
          <dl className="mt-12 grid grid-cols-2 gap-x-8 lg:mt-16">
            {facts.map(([term, value]) => (
              <div key={term} data-fade className="border-t border-hair pt-5">
                <dt className="label text-[0.6rem] text-gold-ink">{term}</dt>
                <dd className="mt-3 text-[0.98rem] text-cocoa">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
