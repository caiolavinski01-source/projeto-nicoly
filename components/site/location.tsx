import Image from "next/image"

import { buttonVariants } from "@/components/ui/button"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"
import { LocationMap } from "./location-map"
import { external, Lines } from "./ui"

/*
 * Quarta dobra — Localização. Desktop: mapa grande sangrando pela esquerda (58vw), informações à direita.
 * Celular: título → mapa → endereço → botão. Reveals (data-line/data-fade/data-rule/data-media) pela
 * camada única de movimento (motion.tsx); o mapa carrega sob demanda (LocationMap).
 */
export function Location() {
  const loc = site.location
  return (
    <section
      id="localizacao"
      aria-labelledby="localizacao-title"
      className="relative z-10 overflow-hidden bg-[linear-gradient(to_bottom,var(--sand),var(--ivory)_22%,var(--ivory)_78%,var(--nude))] text-cocoa-deep"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(34%_50%_at_80%_46%,rgb(220_202_178/0.45),transparent_72%)]"
      />

      <div
        data-section
        className="relative flex flex-col py-24 lg:block lg:h-svh lg:min-h-[44rem] lg:py-0"
      >
        {/* mapa: protagonista, bordas arredondadas só do lado de dentro */}
        <div className="relative order-2 wrap mt-10 lg:absolute lg:inset-y-[11vh] lg:left-0 lg:mt-0 lg:w-[58vw] lg:max-w-none lg:px-0">
          <div
            data-media
            className="relative h-[24rem] overflow-hidden rounded-2xl bg-sand sm:h-[30rem] lg:h-full lg:rounded-l-none lg:rounded-r-[1.5rem]"
          >
            <LocationMap coords={loc.coords} label={loc.building} />
            {/* borda e vinheta suaves no tom do fundo (por cima das ruas, por baixo do marcador e dos controles) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[450] rounded-[inherit] shadow-[inset_0_0_0_1px_rgb(68_55_47/0.1),inset_0_0_70px_rgb(248_245_240/0.55)]"
            />
          </div>
        </div>

        <div className="contents lg:relative lg:wrap lg:grid lg:h-full lg:grid-cols-12 lg:items-center">
          <div className="contents lg:col-span-4 lg:col-start-9 lg:flex lg:flex-col">
            <div className="order-1 wrap lg:mx-0 lg:px-0">
              {/* detalhe da marca: símbolo NC original + fio dourado */}
              <div data-fade className="flex items-center gap-4">
                <Image
                  src="/images/brand/simbolo-nc.png"
                  alt=""
                  aria-hidden="true"
                  width={420}
                  height={328}
                  unoptimized
                  className="w-11"
                />
                <span
                  data-rule
                  aria-hidden="true"
                  className="h-px w-14 bg-gold"
                />
              </div>
              <h2
                id="localizacao-title"
                className="display mt-6 text-[clamp(2.6rem,10vw,3.4rem)] leading-[1] lg:mt-8 lg:text-[clamp(3rem,4.2vw,4.6rem)]"
              >
                <Lines
                  lines={[
                    "Será um prazer",
                    <em key="v" className="text-bronze">
                      receber você.
                    </em>,
                  ]}
                />
              </h2>
              <p
                data-fade
                className="mt-6 max-w-[34ch] text-[1.02rem] leading-relaxed font-light text-cocoa/85 lg:mt-8"
              >
                Encontre nosso espaço e venha viver uma experiência de cuidado e
                naturalidade.
              </p>
            </div>

            <div className="order-3 wrap mt-10 lg:mx-0 lg:mt-12 lg:px-0">
              <address
                data-fade
                className="border-l border-gold/70 pl-5 not-italic"
              >
                <p className="label text-[0.64rem] text-bronze">
                  {loc.building}
                </p>
                <p className="mt-3 text-[1.02rem] leading-relaxed text-cocoa">
                  {loc.street}
                  <br />
                  {loc.city}
                  <br />
                  <span className="text-cocoa/75">CEP {loc.cep}</span>
                </p>
              </address>

              <div data-fade className="mt-9 lg:mt-11">
                <a
                  href={loc.directions}
                  {...external}
                  data-magnetic
                  className={cn(
                    buttonVariants({ variant: "cta-dark", size: "cta" }),
                    "w-full sm:w-auto"
                  )}
                >
                  <span className="cta-roll">
                    <span>Como chegar</span>
                    <span aria-hidden="true">Como chegar</span>
                  </span>
                  <span className="cta-disc" aria-hidden="true">
                    <PinIcon />
                  </span>
                  <span className="sr-only"> (abre a rota no Google Maps)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      className="size-[1.05rem]"
    >
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  )
}
