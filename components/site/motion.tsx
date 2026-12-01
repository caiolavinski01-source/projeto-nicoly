"use client"

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap"

/**
 * Camada de movimento única (GSAP + ScrollTrigger). As seções são Server Components e marcam o que anima:
 * data-line · data-fade · data-rule · data-media · data-row · data-w (palavra) · data-drift (parallax interno)
 *
 * Coreografia do hero: foto (protagonista) → nome em onda (Dra. / Nicoly / Campos) → CTA e apoio.
 * Movimento reduzido: sem deslocamentos, sem pin; só opacidade.
 */
export function Motion() {
  useGSAP(() => {
    const html = document.documentElement
    const header = document.querySelector<HTMLElement>("[data-header]")

    // ——— estados de interface (sempre ativos) ———
    // liga uma classe ao passar do ponto e desliga só ao voltar acima dele (vale até o fim da página)
    const flag = (selector: string, className: string, trigger: string, start: string) => {
      const el = document.querySelector(selector)
      ScrollTrigger.create({
        trigger,
        start,
        onEnter: () => el?.classList.add(className),
        onLeaveBack: () => el?.classList.remove(className),
      })
    }
    flag("[data-header]", "is-solid", "[data-cover]", "top 72px") // seções claras a partir do Sobre mim
    flag("[data-float]", "is-on", "[data-manifesto]", "top 55%")
    // esconde o cabeçalho ao descer e o devolve ao subir (só depois do hero)
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => header?.classList.toggle("is-hidden", self.direction === 1 && self.scroll() > window.innerHeight * 1.2),
    })

    const mm = gsap.matchMedia()

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ease = "expo.out"

      // 1 · Entrada do hero (uma vez)
      if (html.classList.contains("js")) {
        html.classList.add("intro-run")
        const h = "[data-hero] "
        gsap
          .timeline({ defaults: { ease } })
          .fromTo(h + "[data-hero-photo]", { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.8, ease: "expo.inOut" }, 0)
          .fromTo(h + "[data-hero-photo] img", { scale: 1.14 }, { scale: 1, duration: 2.6 }, 0.1)
          .fromTo(h + "[data-glow]", { opacity: 0 }, { opacity: 1, duration: 2.2, ease: "power2.out" }, 0.4)
          // símbolo NC: surge no sentido do traço (esquerda → direita) e assenta
          .fromTo(
            "[data-logo] img",
            { clipPath: "inset(0% 100% 0% 0%)", autoAlpha: 0, y: 6 },
            { clipPath: "inset(0% 0% 0% 0%)", autoAlpha: 1, y: 0, duration: 2, ease: "power3.inOut" },
            0.5
          )
          // nome em onda: passos que encurtam
          .fromTo(h + "[data-line]", { yPercent: 110 }, { yPercent: 0, duration: 1.5, stagger: { each: 0.13, ease: "power1.in" } }, 0.9)
          .fromTo(h + "[data-rule]", { scaleX: 0 }, { scaleX: 1, transformOrigin: "left center", duration: 1.2 }, 1.0)
          .fromTo(h + "[data-fade]", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.07 }, 1.35)
        gsap.set("[data-intro]", { visibility: "visible" })
      }

      // 2 · Saída do hero: a segunda dobra (data-cover) sobe por cima; a foto aproxima e escurece
      const cover = { trigger: "[data-cover]", start: "top bottom", end: "top top", scrub: true }
      gsap.to("[data-parallax-inner]", { scale: 1.08, yPercent: 4, ease: "none", scrollTrigger: cover })
      gsap.to("[data-hero-content]", { yPercent: -18, ease: "none", scrollTrigger: cover })
      gsap.to("[data-hero-veil]", { opacity: 0.65, ease: "none", scrollTrigger: cover })

      // 3 · Apresentação: seção fixa, frase em quatro tempos
      const m = document.querySelector<HTMLElement>("[data-manifesto]")
      if (m) {
        const q = gsap.utils.selector(m)
        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: m, start: "top top", end: "+=130%", scrub: 0.8, pin: true, anticipatePin: 1 },
          })
          .from(q("[data-m1] [data-w]"), { yPercent: 115, duration: 1, stagger: 0.08 })
          .from(q("[data-m2]"), { autoAlpha: 0, y: 24, duration: 0.8 }, "-=0.4")
          .from(q("[data-m3] [data-w]"), { yPercent: 115, duration: 1.2, stagger: 0.12 }, "-=0.2")
          .from(q("[data-m3-rule]"), { scaleX: 0, duration: 1.2, ease: "power2.inOut" }, "-=0.5")
          .from(q("[data-m4] [data-w]"), { yPercent: 115, duration: 1, stagger: 0.1 }, "-=0.8")
          .to({}, { duration: 0.6 }) // respiro antes de soltar a seção
        gsap.from(q("[data-fade], [data-rule]"), {
          autoAlpha: 0,
          duration: 1,
          ease,
          scrollTrigger: { trigger: m, start: "top 70%", once: true },
        })
      }

      // 4 · Reveals por seção (uma vez, ao entrar)
      gsap.utils.toArray<HTMLElement>("[data-section]").forEach((section) => {
        const q = gsap.utils.selector(section)
        const tl = gsap.timeline({ defaults: { ease, duration: 1.4 }, scrollTrigger: { trigger: section, start: "top 70%", once: true } })
        if (q("[data-media]").length)
          tl.fromTo(q("[data-media]"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut", stagger: 0.12 }, 0)
        if (q("[data-frame]").length) tl.fromTo(q("[data-frame]"), { autoAlpha: 0, x: -16, y: -16 }, { autoAlpha: 1, x: 0, y: 0, duration: 1.6 }, 0.7)
        if (q("[data-rule]").length) tl.fromTo(q("[data-rule]"), { scaleX: 0 }, { scaleX: 1, transformOrigin: "left center", duration: 1.4 }, 0.1)
        if (q("[data-line]").length) tl.fromTo(q("[data-line]"), { yPercent: 110 }, { yPercent: 0, stagger: { each: 0.12, ease: "power1.in" } }, 0.2)
        if (q("[data-fade]").length) tl.fromTo(q("[data-fade]"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, stagger: 0.07, duration: 1.1 }, 0.5)
        if (q("[data-row]").length)
          tl.fromTo(q("[data-row]"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, stagger: { each: 0.08, ease: "power1.in" }, duration: 1.1 }, 0.45)
      })

      // 5 · Parallax interno das fotos, faixa de tratamentos e luz do fechamento guiados pela rolagem
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        gsap.fromTo(el, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } })
      })
      if (document.querySelector("[data-band]"))
        gsap.fromTo("[data-band-track]", { xPercent: -4 }, { xPercent: -30, ease: "none", scrollTrigger: { trigger: "[data-band]", start: "top bottom", end: "bottom top", scrub: 0.6 } })
      gsap.fromTo(
        "[data-glow-close]",
        { yPercent: 12, opacity: 0.4 },
        { yPercent: -8, opacity: 1, ease: "none", scrollTrigger: { trigger: "#contato", start: "top bottom", end: "bottom bottom", scrub: true } }
      )
    })

    // Movimento reduzido: menos e mais suave — só opacidade, sem pin nem deslocamento
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.utils.toArray<HTMLElement>("[data-section], [data-manifesto]").forEach((section) => {
        gsap.from(section.querySelectorAll("[data-line], [data-fade], [data-row], [data-media], [data-m1], [data-m2], [data-m3], [data-m4]"), {
          opacity: 0,
          duration: 0.6,
          ease: "power1.out",
          scrollTrigger: { trigger: section, start: "top 75%", once: true },
        })
      })
    })

    // Botões magnéticos: só com ponteiro fino e sem movimento reduzido
    mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
      const cleanups = gsap.utils.toArray<HTMLElement>("[data-magnetic]").map((el) => {
        const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" })
        const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" })
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect()
          xTo((e.clientX - r.left - r.width / 2) * 0.16)
          yTo((e.clientY - r.top - r.height / 2) * 0.3)
        }
        const leave = () => {
          xTo(0)
          yTo(0)
        }
        el.addEventListener("pointermove", move)
        el.addEventListener("pointerleave", leave)
        return () => {
          el.removeEventListener("pointermove", move)
          el.removeEventListener("pointerleave", leave)
        }
      })
      return () => cleanups.forEach((c) => c())
    })
  })

  return null
}
