"use client"

import { useRef, useState, type ReactNode } from "react"

import { gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

const HOLD = 2 // segundos com o slide parado, depois da troca terminar
const SWAP = 1.5 // duração da troca (cortina)
const INTERVAL = SWAP + HOLD // o tempo conta desde o início da troca
const FIRST = 2.7 + HOLD // o primeiro espera a entrada do hero (~2,7 s) terminar

/**
 * Carrossel da primeira dobra. Cada slide ocupa a seção inteira (absolute inset-0);
 * a troca é uma cortina horizontal: o próximo se revela da direita enquanto o atual recua em parallax.
 * Avança sozinho (pausa com foco de teclado dentro, aba oculta ou fora do topo da página);
 * navegação manual por indicadores ou arraste, e aí o avanço automático para.
 */
export function HeroSlides({
  slides,
  labels,
}: {
  slides: ReactNode[]
  labels: string[]
}) {
  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const api = useRef<{ go: (to: number, manual?: boolean) => void }>({
    go: () => {},
  })

  useGSAP(
    () => {
      const el = root.current!
      const items = gsap.utils.toArray<HTMLElement>("[data-slide]", el)
      const bars = gsap.utils.toArray<HTMLElement>("[data-progress]", el)
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
      let current = 0
      let busy = false
      let auto = !reduced
      let timer: gsap.core.Tween | null = null

      const run = (i: number, delay: number) => {
        timer?.kill()
        gsap.set(bars, { scaleX: 0 })
        if (!auto) return gsap.set(bars[i], { scaleX: 1 })
        timer = gsap.fromTo(
          bars[i],
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: delay,
            ease: "none",
            onComplete: () => go((i + 1) % items.length),
          }
        )
      }

      const go = (to: number, manual = false) => {
        if (manual) auto = false
        if (busy || to === current) {
          if (manual) run(current, 0) // para o avanço automático mesmo clicando no slide atual
          return
        }
        busy = true
        const from = items[current]
        const next = items[to]
        const dir = manual && to < current ? -1 : 1
        const done = () => {
          gsap.set(from, { autoAlpha: 0, xPercent: 0, zIndex: 0 })
          gsap.set(next, { clearProps: "clipPath", zIndex: 1 })
          busy = false
        }
        current = to
        setActive(to)
        run(to, INTERVAL)

        gsap.set(next, { autoAlpha: 1, zIndex: 2 })
        if (reduced) {
          gsap.fromTo(
            next,
            { opacity: 0 },
            { opacity: 1, duration: 0.5, onComplete: done }
          )
          return
        }
        gsap
          .timeline({
            defaults: { duration: SWAP, ease: "expo.inOut" },
            onComplete: done,
          })
          .fromTo(
            next,
            {
              clipPath:
                dir > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)",
            },
            { clipPath: "inset(0% 0% 0% 0%)" },
            0
          )
          .to(from, { xPercent: -16 * dir }, 0)
          .fromTo(
            next.querySelector("[data-parallax-inner]"),
            { xPercent: 12 * dir },
            { xPercent: 0 },
            0
          )
          .fromTo(
            next.querySelector("[data-slide-copy]"),
            { autoAlpha: 0, x: 40 * dir },
            { autoAlpha: 1, x: 0, duration: 1.2, ease: "expo.out" },
            0.55
          )
      }
      api.current.go = go

      gsap.set(items.slice(1), { autoAlpha: 0 })
      run(0, FIRST)

      // pausa: foco de teclado dentro do hero, aba oculta ou página rolada além do topo
      let focus = false
      const sync = () => {
        const hold =
          focus || document.hidden || window.scrollY > window.innerHeight * 0.4
        if (hold) timer?.pause()
        else timer?.resume()
      }
      const section = el.closest("section") ?? el
      const on = (t: EventTarget, type: string, fn: (e: Event) => void) => {
        t.addEventListener(type, fn, { passive: true })
        return () => t.removeEventListener(type, fn)
      }
      const offs = [
        on(
          section,
          "focusin",
          (e) => (
            (focus = (e.target as HTMLElement).matches(":focus-visible")),
            sync()
          )
        ),
        on(section, "focusout", () => ((focus = false), sync())),
        on(document, "visibilitychange", sync),
        on(window, "scroll", sync),
      ]

      // arraste horizontal (toque ou mouse) troca o slide
      let x0 = 0
      let y0 = 0
      offs.push(
        on(el, "pointerdown", (e) => {
          const p = e as PointerEvent
          x0 = p.clientX
          y0 = p.clientY
        }),
        on(el, "pointerup", (e) => {
          const p = e as PointerEvent
          const dx = p.clientX - x0
          if (
            Math.abs(dx) > 50 &&
            Math.abs(dx) > Math.abs(p.clientY - y0) * 1.5
          )
            go((current + (dx < 0 ? 1 : items.length - 1)) % items.length, true)
        })
      )

      return () => {
        timer?.kill()
        offs.forEach((off) => off())
      }
    },
    { scope: root }
  )

  return (
    <div ref={root} className="absolute inset-0 touch-pan-y">
      {slides.map((slide, i) => (
        <div
          key={i}
          data-slide
          inert={i !== active}
          aria-roledescription="slide"
          aria-label={`${i + 1} de ${slides.length}: ${labels[i]}`}
          className={cn(
            "absolute inset-0 overflow-hidden bg-umber",
            i === 0 ? "z-1" : "invisible z-0"
          )}
        >
          {slide}
        </div>
      ))}

      {/* indicadores: número + nome (desktop), fio dourado mostra o tempo até a próxima troca */}
      <div
        data-intro
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 wrap lg:bottom-8"
      >
        <div
          data-fade
          role="group"
          aria-label="Destaques da primeira dobra"
          className="pointer-events-auto flex gap-4 lg:gap-7"
        >
          {labels.map((label, i) => (
            <button
              key={label}
              type="button"
              aria-label={`Mostrar ${label}`}
              aria-current={i === active}
              onClick={() => api.current.go(i, true)}
              className="group flex cursor-pointer flex-col gap-2.5 py-2 text-left lg:py-3"
            >
              <span
                className={cn(
                  "label hidden text-[0.58rem] transition-colors duration-300 lg:block",
                  i === active
                    ? "text-ivory"
                    : "text-ivory/50 group-hover:text-ivory/80"
                )}
              >
                {String(i + 1).padStart(2, "0")}
                <span className="ml-3">{label}</span>
              </span>
              <span className="relative block h-px w-10 overflow-hidden bg-ivory/25 lg:w-20">
                <span
                  data-progress
                  className="absolute inset-0 origin-left scale-x-0 bg-gold"
                />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
