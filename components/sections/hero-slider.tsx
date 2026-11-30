"use client"

import { useRef, useState } from "react"
import Image, { type StaticImageData } from "next/image"

import { gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

/** Cores da ambientação de um slide (variáveis CSS aplicadas no <html>, usadas por Hero e cabeçalho). */
export type HeroTone = Record<`--${string}`, string>

export type HeroSlide = {
  src: StaticImageData
  alt: string
  label: string
  /** enquadramento individual (object-position) */
  position: string
  /** fundo da composição */
  background: string
  /** área ocupada pela fotografia (mobile e desktop) */
  regionClassName: string
  /** véu de legibilidade/integração (utilitário em globals.css) */
  veilClassName: string
  sizes: string
  tone: HeroTone
}

const HOLD = 6 // segundos em exibição
const CYCLE = 8.6 // transição (~2.6s) + exibição — também usado na barra de progresso
// máscara da transição: --reveal 0% = oculto, 120% = composição inteira visível (padrão)
const REVEAL_MASK =
  "linear-gradient(to left, #000 calc(var(--reveal, 120%) - 18%), transparent var(--reveal, 120%))"

/**
 * Slider de tela inteira do Hero: cada slide é uma composição própria (fundo,
 * fotografia, véu e paleta). Troca: textos saem, nova composição entra por máscara
 * de borda suave (crossfade na faixa degradê) com zoom discreto, a paleta da página
 * acompanha e os textos reentram em sequência. Fotos sem filtros; o zoom termina em 1.
 * prefers-reduced-motion: sem autoplay; indicadores trocam sem animação.
 */
export function HeroSlider({
  slides,
  children,
}: {
  slides: HeroSlide[]
  children: React.ReactNode
}) {
  const root = useRef<HTMLDivElement>(null)
  const goRef = useRef<(index: number) => void>(() => {})
  const [active, setActive] = useState(0)
  const [autoplay, setAutoplay] = useState(false)

  useGSAP(
    (_, contextSafe) => {
      const html = document.documentElement
      const items = gsap.utils.toArray<HTMLElement>("[data-slide]")
      const inners = items.map(
        (el) => el.querySelector<HTMLElement>("[data-slide-inner]")!
      )
      const lines = gsap.utils.toArray<HTMLElement>("[data-hero-line] > span")
      const fades = gsap.utils.toArray<HTMLElement>("[data-hero-fade]")
      const n = items.length
      const state = {
        current: 0,
        busy: false,
        reduced: false,
        timer: null as gsap.core.Tween | null,
      }

      gsap.set(items, {
        zIndex: (i: number) => (i === 0 ? 2 : 0),
        autoAlpha: (i: number) => (i === 0 ? 1 : 0),
      })
      gsap.set(html, slides[0].tone)

      const schedule = (delay: number) => {
        state.timer?.kill()
        if (!state.reduced && n > 1)
          state.timer = gsap.delayedCall(delay, () =>
            go((state.current + 1) % n)
          )
      }

      const go = contextSafe!((next: number) => {
        if (next === state.current || state.busy) return
        const prev = state.current
        const [a, b] = [items[prev], items[next]]
        const [ai, bi] = [inners[prev], inners[next]]
        state.current = next
        setActive(next)
        state.timer?.kill()

        if (state.reduced) {
          gsap.set(a, { autoAlpha: 0, zIndex: 0 })
          gsap.set(b, { autoAlpha: 1, zIndex: 2, "--reveal": "120%" })
          gsap.set(html, slides[next].tone)
          return
        }

        state.busy = true
        gsap.set(a, { zIndex: 1 })
        gsap.set(b, { zIndex: 2, autoAlpha: 1 })

        gsap
          .timeline({
            onComplete: () => {
              gsap.set(a, { autoAlpha: 0, zIndex: 0 })
              gsap.set(ai, { scale: 1, xPercent: 0 })
              state.busy = false
              schedule(HOLD)
            },
          })
          // 1. textos saem com discrição
          .to(
            lines,
            { yPercent: -105, duration: 0.55, ease: "power2.in", stagger: 0.05 },
            0
          )
          .to(
            fades,
            { autoAlpha: 0, y: -10, duration: 0.45, ease: "power2.in", stagger: 0.03 },
            0
          )
          // 2. nova composição entra (máscara de borda suave = crossfade direcional)
          .fromTo(
            b,
            { "--reveal": "0%" },
            { "--reveal": "118%", duration: 1.8, ease: "power2.inOut" },
            0.2
          )
          // composição que sai: leve aproximação e deslocamento (parallax)
          .to(
            ai,
            { scale: 1.04, xPercent: -1.5, duration: 2, ease: "power2.inOut", overwrite: "auto" },
            0.2
          )
          // 3. paleta da página (textos, botões, cabeçalho) acompanha a ambientação
          .to(html, { ...slides[next].tone, duration: 1.2, ease: "power2.inOut" }, 0.5)
          // 4. textos reentram em sequência
          .fromTo(
            lines,
            { yPercent: 110 },
            { yPercent: 0, duration: 1.1, ease: "power3.out", stagger: 0.1 },
            1.3
          )
          .fromTo(
            fades,
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.07 },
            1.25
          )

        // zoom muito discreto da foto que entra (assenta em 1, sem cortar o enquadramento final)
        gsap.fromTo(
          bi,
          { scale: 1.07, xPercent: 1.5 },
          { scale: 1, xPercent: 0, duration: 3.4, ease: "power2.out", delay: 0.2, overwrite: "auto" }
        )
      })

      goRef.current = go

      // Lido direto (sem gsap.matchMedia): o autoplay precisa nascer neste mesmo contexto,
      // senão o delayedCall dispara `go` a partir de um contexto filho e o GSAP cria uma
      // referência circular entre contextos (stack overflow ao reverter).
      state.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      setAutoplay(!state.reduced)
      if (!state.reduced) {
        gsap.fromTo(
          inners[0],
          { scale: 1.06 },
          { scale: 1, duration: 3.5, ease: "power2.out" }
        )
        schedule(CYCLE)
      }
    },
    { scope: root }
  )

  return (
    <div ref={root} className="relative lg:min-h-svh">
      {slides.map((slide, i) => (
        <div
          key={slide.label}
          data-slide
          aria-hidden={i !== active}
          className={cn("absolute inset-0", i !== 0 && "invisible")}
          style={{
            background: slide.background,
            maskImage: REVEAL_MASK,
            WebkitMaskImage: REVEAL_MASK,
          }}
        >
          <div
            {...(i === 0 ? { "data-hero-photo": "" } : {})}
            className={cn("absolute overflow-hidden", slide.regionClassName)}
          >
            <div data-slide-inner className="absolute inset-0">
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                {...(i === 0 ? { preload: true } : { loading: "eager" as const })}
                placeholder="blur"
                sizes={slide.sizes}
                className="object-cover"
                style={{ objectPosition: slide.position }}
              />
            </div>
            <div aria-hidden className={cn("absolute inset-0", slide.veilClassName)} />
          </div>
        </div>
      ))}

      <div className="relative z-10">{children}</div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
        <div className="mx-auto flex max-w-[1440px] px-5 pb-6 sm:px-10 lg:px-12 lg:pb-9 xl:px-16">
          <div
            role="group"
            aria-label="Fotografias"
            className="pointer-events-auto -ml-1 flex items-center gap-1 text-[var(--hero-fg)]"
          >
            {slides.map((slide, i) => (
              <button
                key={slide.label}
                type="button"
                onClick={() => goRef.current(i)}
                aria-label={`Mostrar ${slide.label}`}
                aria-current={i === active}
                className="group relative h-9 w-12 cursor-pointer outline-offset-2 focus-visible:outline-2 focus-visible:outline-gold"
              >
                <span className="absolute inset-x-1 top-1/2 h-px bg-current opacity-30 transition-opacity group-hover:opacity-60" />
                {i === active && (
                  <span
                    key={active}
                    className={cn(
                      "absolute inset-x-1 top-1/2 h-px origin-left bg-current",
                      autoplay && "animate-[indicator-fill_8.6s_linear_forwards]"
                    )}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
