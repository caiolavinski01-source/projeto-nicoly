"use client"

import "leaflet/dist/leaflet.css"

import { useEffect, useRef } from "react"

import { ScrollTrigger } from "@/lib/gsap"

/**
 * Mapa real (Leaflet + OpenStreetMap), carregado só quando a seção se aproxima da tela.
 * Tons neutros por filtro no plano das ruas (geografia intacta); marcador com o símbolo NC original.
 * A roda do mouse só dá zoom depois de clicar no mapa, para não prender a rolagem da página.
 * Ao entrar na tela o mapa aproxima suavemente até o prédio (sem isso com movimento reduzido).
 */
export function LocationMap({
  coords,
  label,
}: {
  coords: [number, number]
  label: string
}) {
  const el = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = el.current!
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches
    let map: import("leaflet").Map | null = null
    let trigger: ScrollTrigger | null = null
    let cancelled = false

    const load = async () => {
      const L = await import("leaflet")
      if (cancelled) return
      // aproximação só se a seção ainda vai entrar na tela (abrindo a página já nela, começa no zoom final)
      const fly =
        !reduced && node.getBoundingClientRect().top > innerHeight * 0.65
      map = L.map(node, {
        center: coords,
        zoom: fly ? 14 : 16,
        scrollWheelZoom: false,
        zoomControl: false,
      })
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map)
      L.control
        .zoom({
          position: "bottomright",
          zoomInTitle: "Aproximar",
          zoomOutTitle: "Afastar",
        })
        .addTo(map)

      L.marker(coords, {
        title: label,
        alt: label,
        icon: L.divIcon({
          className: "nc-pin",
          html: '<span class="nc-pin__pulse"></span><span class="nc-pin__head"><img src="/images/brand/simbolo-nc.png" alt="" width="420" height="328"></span>',
          iconSize: [52, 64],
          iconAnchor: [26, 64],
          tooltipAnchor: [0, -64], // topo do marcador
        }),
      })
        // mapa estreito (celular): etiqueta acima do marcador, para não ser cortada na borda
        .bindTooltip(label, {
          permanent: true,
          className: "nc-tip",
          ...(node.offsetWidth < 640
            ? { direction: "top", offset: [0, -6] }
            : { direction: "right", offset: [28, 34] }),
        })
        .addTo(map)

      // zoom pela roda só depois de um clique no mapa; volta ao normal quando o ponteiro sai
      map.on("click", () => map?.scrollWheelZoom.enable())
      map.on("mouseout", () => map?.scrollWheelZoom.disable())

      if (fly)
        trigger = ScrollTrigger.create({
          trigger: node,
          start: "top 65%",
          once: true,
          onEnter: () =>
            map?.flyTo(coords, 16, { duration: 2.2, easeLinearity: 0.2 }),
        })
    }

    // carrega o Leaflet (~40 kB) só quando a seção estiver a ~uma tela de distância
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        load()
      },
      { rootMargin: "100% 0px" }
    )
    io.observe(node)

    return () => {
      cancelled = true
      io.disconnect()
      trigger?.kill()
      map?.remove()
    }
  }, [coords, label])

  return (
    <div
      ref={el}
      role="region"
      aria-label={`Mapa interativo: ${label}`}
      className="location-map absolute inset-0"
    />
  )
}
