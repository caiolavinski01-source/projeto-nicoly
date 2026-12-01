import Image from "next/image"

import { buttonVariants } from "@/components/ui/button"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"
import { HeroSlides } from "./hero-slides"
import { ArrowIcon, BookButton, external } from "./ui"

/*
 * Fundo = umber quente. A foto (original, sem edição) se dissolve nele pelas bordas.
 * Desktop: a foto ocupa a metade direita (56vw) em quase toda a altura, começando logo abaixo do menu;
 * o cover corta mais a base que o topo, para o rosto ficar no terço superior. Celular/tablet: foto no topo, texto sobre a base escura.
 * Slide 2 (consultório) repete a mesma grade e os mesmos véus, para os dois terem a mesma altura e leitura.
 */
export function Hero() {
  return (
    <section
      id="inicio"
      data-hero
      aria-labelledby="hero-title"
      aria-roledescription="carrossel"
      className="on-dark sticky top-0 h-svh min-h-[38rem] overflow-hidden bg-umber text-ivory"
    >
      <HeroSlides
        labels={["Dra. Nicoly", "Consultório"]}
        slides={[
          <PortraitSlide key="portrait" />,
          <ClinicSlide key="clinic" />,
        ]}
      />

      <a
        href="#sobre"
        data-intro
        aria-label="Rolar para a próxima seção"
        className="absolute right-[clamp(1.25rem,4vw,3.5rem)] bottom-14 z-10 hidden flex-col items-center gap-4 text-ivory/70 lg:flex"
      >
        <span
          data-fade
          className="label text-[0.58rem] [writing-mode:vertical-rl]"
        >
          Descubra
        </span>
        <span
          data-fade
          aria-hidden="true"
          className="relative h-16 w-px overflow-hidden bg-ivory/20"
        >
          <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-gold" />
        </span>
      </a>
    </section>
  )
}

/** Slide 1 — aprovado. Conteúdo idêntico ao hero anterior. */
function PortraitSlide() {
  const p = site.heroPortrait
  return (
    <>
      <div
        aria-hidden="true"
        data-glow
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(48%_58%_at_64%_30%,rgb(197_164_119/0.2),transparent_72%)]"
      />

      <div
        data-hero-photo
        data-intro
        className="absolute inset-x-0 top-16 h-[76%] lg:top-[4.5rem] lg:right-0 lg:bottom-0 lg:left-auto lg:h-auto lg:w-[56vw] lg:hero-fade-x"
      >
        <div className="absolute inset-0 hero-fade-y lg:hero-fade-y-lg">
          <div data-parallax-inner className="absolute inset-0">
            {/* unoptimized: entrega o arquivo preparado, sem recompressão */}
            <Image
              src={p.src}
              alt={p.alt}
              fill
              preload
              unoptimized
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="object-cover object-[50%_20%] lg:object-[50%_22%]"
            />
          </div>
        </div>
      </div>

      {/* véu superior para o cabeçalho, base escura do texto no celular e véu de saída (animado no scroll) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-umber/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-umber via-umber/80 to-transparent lg:hidden"
      />
      <div
        aria-hidden="true"
        data-hero-veil
        className="pointer-events-none absolute inset-0 bg-umber opacity-0"
      />

      <div
        data-hero-content
        className="relative wrap flex h-full flex-col justify-end pb-8 lg:pb-[15vh]"
      >
        <div data-intro className="lg:-ml-[0.2rem]">
          <p data-fade className="label flex items-center gap-4 text-gold">
            <span
              data-rule
              aria-hidden="true"
              className="h-px w-10 bg-current"
            />
            {site.role}
          </p>
          <h1
            id="hero-title"
            translate="no"
            className="display mt-3 text-[clamp(3rem,13vw,4.75rem)] leading-[0.92] lg:mt-5 lg:text-[clamp(4.5rem,6.4vw,6.75rem)]"
          >
            <span className="line-mask">
              <em
                data-line
                className="mb-[0.06em] text-[0.36em] leading-none text-gold"
              >
                Dra.
              </em>
            </span>
            <span className="line-mask">
              <span data-line>{site.firstName}</span>
            </span>
            <span className="line-mask">
              <span data-line className="pl-[0.55em] lg:pl-[0.85em]">
                {site.lastName}
              </span>
            </span>
          </h1>

          {/* proposta de valor: segundo nível da hierarquia, logo abaixo do nome */}
          <p
            data-fade
            className="mt-6 max-w-[22ch] text-[clamp(1.2rem,4.6vw,1.4rem)] leading-snug font-light text-ivory/90 lg:mt-8 lg:max-w-[26ch] lg:text-[clamp(1.3rem,1.55vw,1.6rem)]"
          >
            Rejuvenescimento facial e corporal,{" "}
            <em className="display text-[1.15em] whitespace-nowrap text-gold">
              com naturalidade.
            </em>
          </p>
        </div>

        <div data-intro className="mt-7 lg:mt-10">
          <div data-fade>
            <BookButton className="w-full sm:w-auto" />
          </div>
        </div>
      </div>
    </>
  )
}

/**
 * Slide 2 — o consultório e onde fica. Sem data-intro/data-line/data-fade: a entrada do hero só anima o slide 1;
 * este anima na troca (data-slide-copy). Endereço e "Como chegar" aparecem quando site.clinic.address for preenchido.
 */
function ClinicSlide() {
  const { photo, address, mapsUrl } = site.clinic
  const maps =
    mapsUrl ??
    (address
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
      : null)
  return (
    <>
      {/* desktop: mesmo painel do slide 1; o cover corta pouco das laterais e mantém o letreiro à vista */}
      <div className="absolute inset-x-0 top-16 h-[76%] lg:top-[4.5rem] lg:right-0 lg:bottom-0 lg:left-auto lg:h-auto lg:w-[56vw] lg:hero-fade-x">
        <div className="absolute inset-0 hero-fade-y lg:hero-fade-y-lg">
          <div data-parallax-inner className="absolute inset-0">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              unoptimized
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="object-cover object-[88%_40%] lg:object-[70%_50%]"
            />
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-umber/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-umber via-umber/80 to-transparent lg:hidden"
      />
      <div
        aria-hidden="true"
        data-hero-veil
        className="pointer-events-none absolute inset-0 bg-umber opacity-0"
      />

      <div
        data-hero-content
        className="relative wrap flex h-full flex-col justify-end pb-12 lg:pb-[15vh]"
      >
        <div data-slide-copy>
          <p className="label flex items-center gap-4 text-gold">
            <span aria-hidden="true" className="h-px w-10 bg-current" />O
            consultório
          </p>
          <h2 className="display mt-4 max-w-[12ch] text-[clamp(2.6rem,11vw,3.6rem)] leading-[0.98] lg:mt-6 lg:text-[clamp(3.4rem,4.8vw,5rem)]">
            Um espaço pensado para{" "}
            <em className="text-gold">cuidar de você.</em>
          </h2>

          <div className="mt-6 max-w-[34ch] text-[1.05rem] leading-relaxed font-light lg:mt-8 lg:text-[1.15rem]">
            {address && (
              <address className="text-ivory/90 not-italic">{address}</address>
            )}
            <p className="text-ivory/70">
              Atendimento em {site.locations.join(" e ")}
            </p>
          </div>

          {maps && (
            <a
              href={maps}
              {...external}
              className={cn(
                buttonVariants({ variant: "pill", size: "pill" }),
                "mt-7 lg:mt-10"
              )}
            >
              Como chegar
              <ArrowIcon className="size-3.5" />
              <span className="sr-only"> (abre o Google Maps)</span>
            </a>
          )}
        </div>
      </div>
    </>
  )
}
