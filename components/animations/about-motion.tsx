"use client"

import { useRef } from "react"

import { gsap, useGSAP } from "@/lib/gsap"

/**
 * Entrada da seção Sobre ao rolar: vídeo revelado por máscara, título em reveal,
 * textos em sequência e parallax leve no bloco de profundidade.
 * Com prefers-reduced-motion: reduce nada é animado.
 */
export function AboutMotion(props: React.ComponentProps<"section">) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: ref.current, start: "top 72%", once: true },
          })
          .fromTo(
            "[data-about-video]",
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut" }
          )
          .fromTo(
            "[data-about-video-img]",
            { scale: 1.15 },
            { scale: 1, duration: 2, ease: "power2.out" },
            0
          )
          .fromTo(
            "[data-about-line] > span",
            { yPercent: 110 },
            { yPercent: 0, duration: 1.1, stagger: 0.1 },
            0.35
          )
          .fromTo(
            "[data-about-fade]",
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.08 },
            0.5
          )

        gsap.fromTo(
          "[data-about-depth]",
          { yPercent: 6 },
          {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: ref.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        )
      })
    },
    { scope: ref }
  )

  return <section ref={ref} {...props} />
}
