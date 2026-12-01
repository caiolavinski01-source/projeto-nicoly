import { site } from "@/lib/site"
import { AboutGallery } from "./about-gallery"
import { Eyebrow, Lines } from "./ui"

/*
 * Segunda dobra — "Sobre mim". Desliza por cima da Hero (fixa) e é ela que conduz a saída da Hero (data-cover).
 * Desktop: fotografia grande à esquerda (46vw, altura total) que se dissolve no chocolate; texto curto à direita.
 * Celular: título → fotografia → controles → texto. Reveals (data-line/data-fade/data-rule/data-media) e
 * parallax (data-drift) vêm da camada única de movimento (motion.tsx); o carrossel é o AboutGallery.
 * Só informação confirmada no perfil: nada de formação, certificações ou tempo de carreira.
 */
export function About() {
  return (
    <section
      id="sobre"
      data-section
      data-cover
      aria-labelledby="sobre-title"
      className="relative z-10 overflow-hidden bg-champagne text-cocoa-deep"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(28%_48%_at_76%_44%,rgb(248_245_240/0.45),transparent_72%),linear-gradient(to_bottom,rgb(68_55_47/0.06),transparent_40%)]"
      />

      <AboutGallery
        photos={site.aboutPhotos}
        intro={
          <>
            <Eyebrow className="text-bronze">Sobre mim</Eyebrow>
            <h2
              id="sobre-title"
              className="display mt-6 text-[clamp(3rem,12vw,4.25rem)] leading-[0.95] lg:mt-8 lg:text-[clamp(3.75rem,5.6vw,6.25rem)]"
            >
              <Lines
                lines={[
                  "Prazer,",
                  <span key="n">
                    sou a <em className="text-bronze">Nicoly.</em>
                  </span>,
                ]}
              />
            </h2>
          </>
        }
        body={
          <>
            <p
              data-fade
              className="display max-w-[20ch] text-[clamp(1.5rem,5.6vw,1.9rem)] leading-[1.15] text-cocoa italic lg:text-[clamp(1.6rem,2vw,2.1rem)]"
            >
              Beleza com naturalidade. Cuidado em cada detalhe.
            </p>
            <p
              data-fade
              className="mt-5 max-w-[42ch] text-[0.98rem] leading-relaxed font-light text-cocoa/85 lg:mt-6"
            >
              {site.role}, dedicada ao rejuvenescimento facial e corporal,
              valorizando a individualidade e a beleza natural de cada pessoa.
            </p>
            <p
              data-fade
              className="label mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.62rem] text-bronze lg:mt-10"
            >
              {site.locations.map((place, i) => (
                <span key={place} className="flex items-center gap-3">
                  {i > 0 && (
                    <span
                      aria-hidden="true"
                      className="size-1 rounded-full bg-gold"
                    />
                  )}
                  {place}
                </span>
              ))}
              {site.registry && (
                <span className="flex items-center gap-3 text-stone">
                  <span
                    aria-hidden="true"
                    className="size-1 rounded-full bg-gold"
                  />
                  {site.registry}
                </span>
              )}
            </p>
          </>
        }
      />
    </section>
  )
}
