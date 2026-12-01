"use client"

import { useRef } from "react"

import { gsap, useGSAP } from "@/lib/gsap"

/**
 * Coreografia do Hero. Os estados iniciais vivem em globals.css ([data-hero-*]),
 * então o markup é renderizado no servidor e apenas revelado aqui.
 * Com prefers-reduced-motion: reduce nada é ocultado nem animado.
 */
export function HeroIntro(props: React.ComponentProps<"section">) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        ref.current?.setAttribute("data-hero-ready", "")
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } })

        tl.fromTo(
          "[data-hero-photo]",
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" }
        )
          .fromTo(
            "[data-hero-line] > span",
            { yPercent: 110, y: 0 },
            { yPercent: 0, duration: 1.25, stagger: 0.11 },
            0.45
          )
          .fromTo(
            "[data-hero-fade]",
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.09 },
            0.3
          )      })
    },
    { scope: ref }
  )

  return <section ref={ref} {...props} />
}
