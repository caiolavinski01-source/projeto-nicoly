"use client"

import Image from "next/image"
import { useRef } from "react"

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap"
import type { Photo } from "@/lib/site"
import { Edges } from "./ui"

/**
 * Comparação antes/depois: as duas fotos sobrepostas no mesmo quadro, "Antes" à esquerda da linha.
 * Arraste (mouse ou dedo; o gesto vertical continua rolando a página) ou use as setas do teclado.
 * Ao entrar na tela, a linha faz um pequeno vaivém para mostrar que é interativa (não com movimento reduzido).
 */
export function Compare({
  before,
  after,
  label,
  aspect,
  position,
  sizes,
  edges,
}: {
  before: Photo
  after: Photo
  label: string
  aspect: string
  position?: string
  sizes: string
  edges: { x: boolean; y: boolean }
}) {
  const root = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)

  useGSAP(
    () => {
      const el = root.current!
      const range = input.current!
      const state = { pos: 50 }
      let touched = false
      const set = (pos: number) => {
        state.pos = Math.min(100, Math.max(0, pos))
        el.style.setProperty("--p", String(state.pos))
        range.value = String(Math.round(state.pos))
      }
      const fromX = (x: number) => {
        const r = el.getBoundingClientRect()
        set(((x - r.left) / r.width) * 100)
      }

      let dragging = false
      const down = (e: PointerEvent) => {
        if (e.pointerType === "mouse") e.preventDefault() // sem arrasto nativo da imagem nem seleção
        touched = true
        gsap.killTweensOf(state)
        dragging = true
        el.setPointerCapture(e.pointerId)
        fromX(e.clientX)
      }
      const move = (e: PointerEvent) => dragging && fromX(e.clientX)
      const up = () => (dragging = false)
      const key = () => {
        touched = true
        gsap.killTweensOf(state)
        set(Number(range.value))
      }
      el.addEventListener("pointerdown", down)
      el.addEventListener("pointermove", move)
      el.addEventListener("pointerup", up)
      el.addEventListener("pointercancel", up)
      range.addEventListener("input", key)

      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
      const hint = reduced
        ? null
        : ScrollTrigger.create({
            trigger: el,
            start: "top 65%",
            once: true,
            onEnter: () =>
              !touched &&
              gsap
                .timeline({ delay: 0.9 })
                .to(state, { pos: 38, duration: 0.9, ease: "power2.inOut" })
                .to(state, { pos: 60, duration: 1.1, ease: "power2.inOut" })
                .to(state, { pos: 50, duration: 0.8, ease: "power2.out" })
                .eventCallback("onUpdate", () => set(state.pos)),
          })

      return () => {
        hint?.kill()
        gsap.killTweensOf(state)
        el.removeEventListener("pointerdown", down)
        el.removeEventListener("pointermove", move)
        el.removeEventListener("pointerup", up)
        el.removeEventListener("pointercancel", up)
        range.removeEventListener("input", key)
      }
    },
    { scope: root }
  )

  const img = {
    fill: true,
    unoptimized: true,
    sizes,
    className: "object-cover",
    style: { objectPosition: position },
    draggable: false,
  }
  return (
    <div
      ref={root}
      data-compare
      className="group/compare relative cursor-ew-resize touch-pan-y overflow-hidden select-none"
      style={{ aspectRatio: aspect, "--p": 50 } as React.CSSProperties}
    >
      {/* bordas externas dissolvem no fundo da seção (só o entorno; rostos e lábios ficam fora do degradê) */}
      <Edges {...edges}>
        <Image src={after.src} alt={after.alt} {...img} />
        <div
          className="absolute inset-0"
          style={{ clipPath: "inset(0 calc(100% - var(--p) * 1%) 0 0)" }}
        >
          <Image src={before.src} alt={before.alt} {...img} />
        </div>
      </Edges>

      {/* identificação: cada etiqueta some quando o seu lado fica estreito demais */}
      <span
        aria-hidden="true"
        className="compare-tag left-3 lg:left-5"
        style={{ opacity: "clamp(0, (var(--p) - 14) / 8, 1)" }}
      >
        Antes
      </span>
      <span
        aria-hidden="true"
        className="compare-tag right-3 lg:right-5"
        style={{ opacity: "clamp(0, (86 - var(--p)) / 8, 1)" }}
      >
        Depois
      </span>

      {/* linha + alça */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-ivory/90 shadow-[0_0_12px_rgb(38_27_20/0.35)]"
        style={{ left: "calc(var(--p) * 1%)" }}
      >
        <span className="compare-handle group-has-[input:focus-visible]/compare:outline-2 group-has-[input:focus-visible]/compare:outline-offset-2 group-has-[input:focus-visible]/compare:outline-gold-ink">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            className="size-4"
          >
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
      </div>

      <input
        ref={input}
        type="range"
        min={0}
        max={100}
        defaultValue={50}
        aria-label={`Comparar antes e depois: ${label}`}
        className="sr-only"
      />
    </div>
  )
}
