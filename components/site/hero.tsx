import Image from "next/image"

import { site } from "@/lib/site"
import { BookButton } from "./ui"

/*
 * Fundo = sombras quentes da própria foto (umber). A foto se dissolve nele pelas bordas
 * e recebe a mesma luz âmbar do painel de madeira; o sobrenome avança sobre a área esvanecida.
 * Celular/tablet: foto em tela cheia, nome sobre a base escura (abaixo do queixo).
 */
export function Hero() {
  const p = site.portrait
  return (
    <section id="inicio" data-hero aria-labelledby="hero-title" className="on-dark sticky top-0 h-svh min-h-[38rem] overflow-hidden bg-umber text-ivory">
      <div
        aria-hidden="true"
        data-glow
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(48%_58%_at_64%_30%,rgb(197_164_119/0.2),transparent_72%)]"
      />

      <div
        data-hero-photo
        data-intro
        className="hero-fade-y absolute inset-x-0 top-0 h-[84%] lg:hero-fade-x lg:inset-y-0 lg:right-0 lg:left-auto lg:h-full lg:w-[54vw]"
      >
        <div data-parallax-inner className="absolute inset-0">
          <Image
            src={p.src}
            alt={p.alt}
            fill
            preload
            quality={90}
            sizes="(min-width: 1024px) 54vw, 100vw"
            className="object-cover object-[56%_15%] lg:object-[50%_8%]"
          />
        </div>
      </div>

      {/* véu superior para o cabeçalho e véu de saída (animado no scroll) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-umber/70 to-transparent" />
      <div aria-hidden="true" data-hero-veil className="pointer-events-none absolute inset-0 bg-umber opacity-0" />

      <div data-hero-content className="wrap relative flex h-full flex-col justify-end pb-8 lg:pb-14">
        <div data-intro>
          <p data-fade className="label flex items-center gap-4 text-gold">
            <span data-rule aria-hidden="true" className="h-px w-10 bg-current" />
            {site.role}
          </p>
          <h1 id="hero-title" translate="no" className="display mt-3 text-[clamp(3.6rem,16vw,6.5rem)] leading-[0.86] lg:mt-5 lg:text-[clamp(6rem,10vw,10.25rem)]">
            <span className="line-mask">
              <em data-line className="text-[0.3em] leading-none text-gold">
                Dra.
              </em>
            </span>
            <span className="line-mask">
              <span data-line>{site.firstName}</span>
            </span>
            <span className="line-mask">
              <span data-line className="pl-[0.75em] lg:pl-[1.55em]">
                {site.lastName}
              </span>
            </span>
          </h1>
        </div>

        <div data-intro className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10 lg:mt-10">
          <div data-fade>
            <BookButton className="w-full sm:w-auto" />
          </div>
          <p data-fade className="hidden max-w-[22ch] text-[1.05rem] leading-snug font-light text-ivory/75 lg:block">
            Rejuvenescimento facial e corporal, com naturalidade.
          </p>
        </div>
      </div>

      <a
        href="#apresentacao"
        data-intro
        aria-label="Rolar para a próxima seção"
        className="absolute right-[clamp(1.25rem,4vw,3.5rem)] bottom-14 hidden flex-col items-center gap-4 text-ivory/70 lg:flex"
      >
        <span data-fade className="label text-[0.58rem] [writing-mode:vertical-rl]">
          Descubra
        </span>
        <span data-fade aria-hidden="true" className="relative h-16 w-px overflow-hidden bg-ivory/20">
          <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-gold" />
        </span>
      </a>
    </section>
  )
}
