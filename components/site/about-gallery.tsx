"use client"

import Image from "next/image"
import { useRef, useState, type ReactNode } from "react"

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

type AboutPhoto = {
  src: string
  alt: string
  position: string
  origin: string
  fade?: string
}

const HOLD = 2 // segundos com a foto parada, depois da troca terminar
const WIPE = 1.7 // duração da troca
const ZOOM = 9.2 // duração do zoom lento (ritmo próprio; é interrompido na troca)
const fadeOf = (p: AboutPhoto) => p.fade ?? "16%" // largura do degradê lateral (desktop): só a borda, nunca sobre as pessoas

/**
 * Carrossel editorial da seção "Sobre mim" — só automático, sem controles.
 * Troca = crossfade com máscara diagonal suave (--wipe) + zoom lento contínuo em cada foto.
 * Avança só com a seção na tela e a aba visível; os fios mostram o tempo até a próxima foto.
 * Movimento reduzido: sem zoom nem máscara, troca só por opacidade.
 */
export function AboutGallery({
  photos,
  intro,
  body,
}: {
  photos: AboutPhoto[]
  intro: ReactNode
  body: ReactNode
}) {
  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const n = photos.length

  useGSAP(
    () => {
      const el = root.current!
      const q = gsap.utils.selector(el)
      const stage = q("[data-stage]")[0] as HTMLElement
      const slides = q("[data-about-slide]") as HTMLElement[]
      const kbs = q("[data-kb]") as HTMLElement[]
      const bars = q("[data-bar]") as HTMLElement[]
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
      let current = 0
      let inView = false
      let timer: gsap.core.Tween | null = null
      let zoom: gsap.core.Tween | null = null

      const hold = () => !inView || document.hidden
      const sync = () => {
        if (hold()) {
          timer?.pause()
          zoom?.pause()
        } else {
          timer?.resume()
          zoom?.resume()
        }
      }

      // zoom progressivo: parte de 1 e cresce 6% durante toda a permanência da foto
      const breathe = (i: number) => {
        if (reduced) return
        zoom = gsap.fromTo(
          kbs[i],
          { scale: 1 },
          {
            scale: 1.06,
            duration: ZOOM,
            ease: "none",
            paused: hold(),
          }
        )
      }

      // fios de progresso: anteriores cheios, atual enchendo, seguintes vazios
      const run = (i: number, delay: number) => {
        timer?.kill()
        bars.forEach((bar, j) => gsap.set(bar, { scaleX: j < i ? 1 : 0 }))
        timer = gsap.fromTo(
          bars[i],
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: delay,
            ease: "none",
            paused: hold(),
            onComplete: () => go((i + 1) % n),
          }
        )
      }

      const go = (to: number) => {
        const from = current
        const prev = slides[from]
        const next = slides[to]
        current = to
        setActive(to)
        run(to, WIPE + HOLD) // conta desde o início da troca
        gsap.to(stage, {
          "--fade": fadeOf(photos[to]),
          duration: reduced ? 0.6 : WIPE,
          ease: "power2.inOut",
        })

        const done = () => {
          gsap.set(prev, { autoAlpha: 0, zIndex: 0 })
          next.classList.remove("about-wipe")
          gsap.set(next, { zIndex: 1, clearProps: "--wipe" })
        }
        gsap.set(prev, { zIndex: 1 })
        gsap.set(next, { autoAlpha: 1, zIndex: 2 })
        if (reduced) {
          gsap.fromTo(
            next,
            { opacity: 0 },
            {
              opacity: 1,
              duration: 1.2,
              ease: "power1.inOut",
              onComplete: done,
            }
          )
          return
        }
        zoom?.kill()
        gsap.to(kbs[from], { scale: "+=0.015", duration: WIPE, ease: "none" }) // a foto que sai continua respirando
        breathe(to)
        next.classList.add("about-wipe")
        gsap
          .timeline({ onComplete: done })
          .fromTo(
            next,
            { "--wipe": "0%" },
            { "--wipe": "140%", duration: WIPE, ease: "power2.inOut" },
            0
          )
          .fromTo(
            next,
            { opacity: 0 },
            { opacity: 1, duration: WIPE * 0.7, ease: "power1.out" },
            0
          )
      }

      gsap.set(slides.slice(1), { autoAlpha: 0 })
      breathe(0)
      run(0, HOLD)

      const st = ScrollTrigger.create({
        trigger: el,
        start: "top 65%",
        end: "bottom 35%",
        onToggle: (self) => {
          inView = self.isActive
          sync()
        },
      })
      document.addEventListener("visibilitychange", sync)

      return () => {
        st.kill()
        timer?.kill()
        zoom?.kill()
        document.removeEventListener("visibilitychange", sync)
      }
    },
    { scope: root }
  )

  return (
    <div
      ref={root}
      className="relative flex flex-col pt-24 pb-16 lg:block lg:h-svh lg:min-h-[44rem] lg:p-0"
    >
      {/* palco: foto grande abaixo do menu, dissolve no fundo pela direita (desktop) e pela base (celular) */}
      <div className="relative order-2 mt-10 aspect-[4/5] w-full lg:absolute lg:top-24 lg:bottom-0 lg:left-0 lg:mt-0 lg:aspect-auto lg:w-[46vw]">
        <div
          data-stage
          style={{ "--fade": fadeOf(photos[0]) } as React.CSSProperties}
          className="absolute inset-0 lg:fade-right"
          role="group"
          aria-roledescription="carrossel"
          aria-label="Fotografias da Dra. Nicoly"
        >
          {/* só a base se dissolve: nada sobre a cabeça; sem parallax para não cortar o topo da foto */}
          <div className="absolute inset-0 fade-bottom lg:[--fade-b:84%]">
            <div data-media className="absolute inset-0 overflow-hidden">
              <div className="absolute inset-0">
                {photos.map((p, i) => (
                  <div
                    key={p.src}
                    data-about-slide
                    aria-hidden={i !== active}
                    aria-roledescription="slide"
                    aria-label={`${i + 1} de ${n}`}
                    className={cn("absolute inset-0", i > 0 && "invisible")}
                  >
                    <div
                      data-kb
                      className="absolute inset-0 will-change-transform"
                      style={{ transformOrigin: p.origin }}
                    >
                      <Image
                        src={p.src}
                        alt={p.alt}
                        fill
                        unoptimized
                        sizes="(min-width: 1024px) 46vw, 100vw"
                        className="object-cover"
                        style={{ objectPosition: p.position }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* texto: no celular os blocos se reordenam ao redor da foto (display: contents) */}
      <div className="contents lg:relative lg:wrap lg:grid lg:h-full lg:grid-cols-12 lg:items-center">
        <div className="contents lg:col-span-5 lg:col-start-8 lg:flex lg:flex-col">
          <div className="order-1 wrap lg:order-none lg:mx-0 lg:px-0">
            {intro}
          </div>
          <div className="order-4 wrap mt-10 lg:order-none lg:mx-0 lg:mt-10 lg:px-0">
            {body}
          </div>

          {/* fios de progresso (decorativos): o tempo de cada foto */}
          <div className="order-3 wrap mt-8 lg:order-none lg:mx-0 lg:mt-14 lg:px-0">
            <div
              data-fade
              aria-hidden="true"
              className="flex max-w-[20rem] gap-1.5"
            >
              {photos.map((p) => (
                <span key={p.src} className="relative h-px flex-1 bg-cocoa/15">
                  <span
                    data-bar
                    className="absolute inset-0 origin-left scale-x-0 bg-bronze"
                  />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
