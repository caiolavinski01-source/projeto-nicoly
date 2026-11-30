import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react"

import { HeroIntro } from "@/components/animations/hero-intro"
import { HeroSlider, type HeroSlide } from "@/components/sections/hero-slider"
import { site } from "@/lib/site"
// versões HD (upscale Lanczos + nitidez leve) — os originais seguem intactos ao lado
import consultorio from "@/public/images/nicoly/hero/consultorio-hd.jpg"
import nicolyHero from "@/public/images/nicoly/hero/nicoly-hero-hd.jpg"

const container =
  "mx-auto max-w-[1440px] px-5 pt-[calc(5rem+56svh+2.25rem)] pb-20 sm:px-10 lg:flex lg:min-h-svh lg:items-center lg:px-12 lg:pt-28 lg:pb-20 xl:px-16"

/* Slide 1 — apresentação da Dra. Nicoly (aprovado) */
const nicolyContent = (
  <div className={container}>
    <div className="lg:w-[46%] lg:pr-6 xl:pr-12">
      <div data-hero-fade className="flex items-center gap-4">
        <span aria-hidden className="h-px w-10 bg-[#a88352]" />
        {/* celular: nome e profissão em duas linhas; a partir de sm, uma linha */}
        <p className="text-[0.66rem] leading-relaxed font-medium tracking-[0.3em] text-taupe uppercase sm:text-[0.7rem]">
          <span className="block sm:inline lg:max-xl:block">{site.name}</span>
          <span aria-hidden className="mx-2.5 hidden text-[#a88352] sm:inline lg:max-xl:hidden">
            •
          </span>
          <span className="block sm:inline lg:max-xl:block">{site.role}</span>
        </p>
      </div>

      <h1
        id="hero-title"
        className="mt-7 font-serif text-[clamp(3.1rem,14vw,5.25rem)] leading-[0.94] font-light tracking-[-0.02em] text-cocoa lg:mt-[clamp(2rem,5svh,3rem)] lg:text-[min(6.6vw,11.5svh,7.5rem)]"
      >
        {["Beleza em", "sua essência."].map((line) => (
          <span key={line} data-hero-line className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
            <span className="block">{line}</span>
          </span>
        ))}
      </h1>

      <p
        data-hero-fade
        className="mt-5 font-serif text-[1.65rem] leading-tight text-gold-deep italic sm:text-[2rem] lg:mt-[clamp(1rem,2.5svh,1.75rem)] lg:text-[min(2.4vw,4.2svh,2.4rem)]"
      >
        Cuidado em cada detalhe.
      </p>

      <p
        data-hero-fade
        className="mt-6 max-w-[27rem] text-[0.95rem] leading-relaxed text-taupe lg:mt-[clamp(1.25rem,3svh,2rem)] lg:text-base"
      >
        {site.specialty} conduzido com responsabilidade, para realçar a sua beleza natural.
      </p>

      <div
        data-hero-fade
        className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4 lg:mt-[clamp(1.75rem,5svh,3rem)] lg:max-xl:w-fit lg:max-xl:flex-col lg:max-xl:gap-3"
      >
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex h-14 items-center justify-center gap-3 overflow-hidden bg-cocoa px-8 text-[0.7rem] font-semibold tracking-[0.24em] whitespace-nowrap text-ivory uppercase shadow-[0_10px_30px_-12px_rgba(42,32,27,0.45)] outline-offset-4 focus-visible:outline-2 focus-visible:outline-gold"
        >
          <span
            aria-hidden
            className="absolute inset-0 origin-left scale-x-0 bg-gold-deep transition-transform duration-700 ease-editorial group-hover:scale-x-100"
          />
          <span className="relative">Agendar avaliação</span>
          <ArrowUpRight
            aria-hidden
            className="relative size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
          <span className="sr-only">(abre o WhatsApp em nova aba)</span>
        </a>
        <a
          href="#tratamentos"
          className="group inline-flex h-14 items-center justify-center gap-3 border border-cocoa/40 px-8 text-[0.7rem] font-medium tracking-[0.24em] whitespace-nowrap text-cocoa uppercase transition-colors duration-500 outline-offset-4 hover:bg-cocoa/[0.08] focus-visible:outline-2 focus-visible:outline-gold"
        >
          Conhecer tratamentos
          <ArrowRight aria-hidden className="size-4 transition-transform duration-500 group-hover:translate-x-0.5" />
        </a>
      </div>

      <p
        data-hero-fade
        className="mt-10 flex items-center gap-3 text-[0.66rem] tracking-[0.22em] text-taupe uppercase lg:mt-[clamp(2rem,6svh,4rem)]"
      >
        <MapPin aria-hidden className="size-3.5 text-gold-deep" />
        {site.locations[0]}
        <span aria-hidden className="h-3 w-px bg-[#a88352]" />
        {site.locations[1]}
      </p>
    </div>
  </div>
)

/* Slide 2 — o consultório como protagonista e os procedimentos como foco */
const consultorioContent = (
  <div className={container}>
    <div className="lg:w-[48%] lg:pr-4">
      <div data-hero-fade className="flex items-center gap-4">
        <span aria-hidden className="h-px w-10 bg-gold" />
        <p className="text-[0.66rem] leading-relaxed font-medium tracking-[0.3em] text-[#e6dacb] uppercase sm:text-[0.7rem]">
          O consultório
          <span aria-hidden className="mx-2.5 text-gold">•</span>
          Procedimentos
        </p>
      </div>

      <h2 className="mt-7 font-serif text-[clamp(2.3rem,9.6vw,4rem)] leading-[0.98] font-light tracking-[-0.015em] text-[#f6efe6] lg:mt-[clamp(1.5rem,4svh,2.5rem)] lg:text-[min(3.9vw,8svh,4.75rem)]">
        {["Ciência e cuidado", "em cada procedimento."].map((line) => (
          <span key={line} data-hero-line className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
            <span className="block">{line}</span>
          </span>
        ))}
      </h2>

      <p
        data-hero-fade
        className="mt-5 max-w-[30rem] font-serif text-[1.35rem] leading-snug text-[#dcc093] italic sm:text-[1.6rem] lg:mt-[clamp(1rem,2.5svh,1.5rem)] lg:text-[min(1.9vw,3.5svh,1.85rem)]"
      >
        Tratamentos personalizados para valorizar sua beleza natural.
      </p>

      <ul
        data-hero-fade
        aria-label="Procedimentos"
        className="mt-8 grid border-t border-[#f6efe6]/15 sm:grid-cols-2 sm:gap-x-8 lg:mt-[clamp(1.5rem,4svh,2.5rem)]"
      >
        {site.treatments.map((treatment, i) => (
          <li
            key={treatment}
            className="flex items-baseline gap-4 border-b border-[#f6efe6]/15 py-3 lg:py-[clamp(0.6rem,1.4svh,0.9rem)]"
          >
            <span aria-hidden className="w-6 font-serif text-sm text-[#dcc093] italic">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-[0.74rem] font-medium tracking-[0.16em] text-[#f6efe6] uppercase">
              {treatment}
            </span>
          </li>
        ))}
      </ul>

      <div
        data-hero-fade
        className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4 lg:mt-[clamp(1.75rem,4.5svh,2.75rem)] lg:max-xl:w-fit lg:max-xl:flex-col lg:max-xl:gap-3"
      >
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex h-14 items-center justify-center gap-3 overflow-hidden bg-[#cdae80] px-8 text-[0.7rem] font-semibold tracking-[0.24em] whitespace-nowrap text-[#2a201b] uppercase shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)] outline-offset-4 focus-visible:outline-2 focus-visible:outline-gold"
        >
          <span
            aria-hidden
            className="absolute inset-0 origin-left scale-x-0 bg-[#e0c69c] transition-transform duration-700 ease-editorial group-hover:scale-x-100"
          />
          <span className="relative">Agendar avaliação</span>
          <ArrowUpRight
            aria-hidden
            className="relative size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
          <span className="sr-only">(abre o WhatsApp em nova aba)</span>
        </a>
        <a
          href="#tratamentos"
          className="group inline-flex h-14 items-center justify-center gap-3 border border-[#f6efe6]/50 px-8 text-[0.7rem] font-medium tracking-[0.24em] whitespace-nowrap text-[#f6efe6] uppercase transition-colors duration-500 outline-offset-4 hover:bg-[#f6efe6]/10 focus-visible:outline-2 focus-visible:outline-gold"
        >
          Conhecer tratamentos
          <ArrowRight aria-hidden className="size-4 transition-transform duration-500 group-hover:translate-x-0.5" />
        </a>
      </div>
    </div>
  </div>
)

/*
 * Cada slide é uma composição de tela inteira com ambientação, fotografia e conteúdo próprios.
 * Slide 1 (sempre o primeiro): Dra. Nicoly sobre nude/champagne quente — foto em altura
 *   total à direita (retrato vertical: em tela cheia horizontal o texto cobriria o rosto).
 * Slide 2: consultório ocupando toda a área abaixo do cabeçalho, madeira e luz dourada
 *   dominando; textos sobre véu escuro só do lado esquerdo.
 * `tone` = cores do cabeçalho/indicadores para o slide (animadas pelo slider).
 */
const slides: HeroSlide[] = [
  {
    src: nicolyHero,
    alt: "Dra. Nicoly Campos sorrindo, de jaleco branco, em seu consultório",
    label: "apresentação da Dra. Nicoly Campos",
    position: "50% 0%",
    background: "linear-gradient(90deg, #f1e6d8 0%, #e6d2bc 52%, #dcc3a6 100%)",
    regionClassName:
      "inset-x-0 top-20 h-[56svh] max-lg:[mask-image:linear-gradient(to_bottom,#000_72%,transparent)] lg:top-28 lg:bottom-0 lg:right-0 lg:left-auto lg:h-auto lg:w-[52%]",
    veilClassName: "veil-nicoly",
    sizes: "(min-width: 1024px) 52vw, 100vw",
    tone: {
      "--hero-fg": "#44372f",
      "--header-fg": "#5c4b41",
      "--header-active": "#44372f",
      "--cta-bg": "#44372f",
      "--cta-fg": "#f8f5f0",
      "--cta-hover": "#8a6a44",
    },
    content: nicolyContent,
  },
  {
    src: consultorio,
    alt: "Consultório da Dra. Nicoly Campos: parede de madeira ripada com iluminação quente, mesa branca com base dourada e a identificação DRA. NICOLY CAMPOS",
    label: "consultório e procedimentos",
    position: "50% 46%",
    background: "#1d1612",
    regionClassName: "inset-x-0 top-20 h-[56svh] lg:top-28 lg:bottom-0 lg:h-auto",
    veilClassName: "veil-consultorio",
    sizes: "100vw",
    tone: {
      "--hero-fg": "#f6efe6",
      "--header-fg": "#eadfd0",
      "--header-active": "#ffffff",
      "--cta-bg": "#cdae80",
      "--cta-fg": "#2a201b",
      "--cta-hover": "#e0c69c",
    },
    content: consultorioContent,
  },
]

export function Hero() {
  return (
    <HeroIntro
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[#e8d6c1]"
    >
      <HeroSlider slides={slides} />
    </HeroIntro>
  )
}
