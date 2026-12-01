import Image from "next/image"
import { Fragment } from "react"

import { site, type ResultGroup, type ResultItem } from "@/lib/site"
import { cn } from "@/lib/utils"
import { Compare } from "./compare"
import { Edges, Eyebrow, Lines } from "./ui"

/*
 * Terceira dobra — Resultados. Fundo claro (nude), os resultados labiais numa faixa champagne própria,
 * com as maiores fotografias da seção. Cada comparação é uma paciente; nenhuma numeração na seção.
 * Reveals por bloco (cada item é um data-section: a foto abre quando ele entra na tela).
 */
export function Results() {
  const groups = site.results
  if (!groups.length) return null
  return (
    <section
      id="resultados"
      aria-labelledby="resultados-title"
      className="relative z-10 overflow-x-clip bg-sand text-cocoa-deep"
    >
      <div
        data-section
        className="relative wrap grid gap-8 pt-24 pb-16 lg:grid-cols-12 lg:items-end lg:pt-36 lg:pb-24"
      >
        {/* marca d'água: símbolo NC original, muito suave, no respiro ao lado do título */}
        <Image
          src="/images/brand/simbolo-nc.png"
          alt=""
          aria-hidden="true"
          width={420}
          height={328}
          unoptimized
          className="pointer-events-none absolute -top-6 right-[clamp(1.25rem,4vw,3.5rem)] w-[min(62vw,26rem)] opacity-[0.07] select-none lg:top-10"
        />
        <div className="relative lg:col-span-7">
          <Eyebrow className="text-bronze">Resultados</Eyebrow>
          <h2
            id="resultados-title"
            className="display mt-6 text-[clamp(2.6rem,10vw,3.6rem)] leading-[1] lg:mt-8 lg:text-[clamp(3.4rem,5vw,5.5rem)]"
          >
            <Lines
              lines={[
                "Resultados que",
                <span key="b">
                  valorizam a <em className="text-bronze">sua beleza.</em>
                </span>,
              ]}
            />
          </h2>
        </div>
        <p
          data-fade
          className="relative max-w-[40ch] text-[1rem] leading-relaxed font-light text-cocoa/85 lg:col-span-4 lg:col-start-9 lg:pb-3"
        >
          Conheça alguns resultados dos procedimentos realizados pela{" "}
          {site.name}, com foco na naturalidade e na individualidade de cada
          paciente.
        </p>
      </div>

      {groups.map((group, i) => (
        <Group key={group.title} group={group} last={i === groups.length - 1} />
      ))}
    </section>
  )
}

function Group({ group, last }: { group: ResultGroup; last: boolean }) {
  const { highlight } = group
  const comparable = group.items.some((it) => it.before)
  const seen: Record<string, number> = {}
  return (
    <div
      className={cn(
        // faixa dos lábios: champagne que nasce e termina no creme da seção (sem borda dura)
        highlight
          ? "bg-[linear-gradient(to_bottom,var(--sand),var(--champagne)_14%,var(--champagne)_86%,var(--sand))] py-20 lg:py-32"
          : "pb-20 lg:pb-32",
        last && "pb-12 lg:pb-16"
      )}
    >
      <div className="wrap">
        <div
          data-section
          className="relative flex flex-col gap-3 border-b border-cocoa/15 pb-6 sm:flex-row sm:items-end sm:justify-between"
        >
          {/* detalhe dourado sobre o fio do título */}
          <span
            data-rule
            aria-hidden="true"
            className="absolute -bottom-px left-0 h-px w-16 bg-gold lg:w-24"
          />
          <h3
            className={cn(
              "display leading-[1]",
              highlight
                ? "text-[clamp(2.6rem,10vw,3.4rem)] lg:text-[clamp(3.6rem,5.6vw,6rem)]"
                : "text-[clamp(2rem,8vw,2.6rem)] lg:text-[clamp(2.4rem,3.4vw,3.6rem)]"
            )}
          >
            <Lines lines={[group.title]} />
          </h3>
          {comparable && (
            <p data-fade className="label text-[0.6rem] text-bronze sm:pb-2">
              Arraste para comparar
            </p>
          )}
        </div>

        <ul className="mt-12 grid gap-y-16 lg:mt-16 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-24">
          {group.items.map((item, i) => {
            const nth = (seen[item.layout] = (seen[item.layout] ?? -1) + 1)
            return (
              <Fragment key={item.after.src}>
                <li
                  data-section
                  className={cn(
                    span[item.layout],
                    edgeWidth[item.layout],
                    nth % 2 === 1 && offset[item.layout]
                  )}
                >
                  <Result item={item} />
                </li>
                {/* faixa labial: o símbolo NC ocupa o respiro ao lado da primeira comparação (desktop) */}
                {highlight && i === 0 && (
                  <li
                    aria-hidden="true"
                    className="hidden items-center justify-center lg:col-span-4 lg:flex"
                  >
                    <Image
                      src="/images/brand/simbolo-nc.png"
                      alt=""
                      width={420}
                      height={328}
                      unoptimized
                      className="w-44 opacity-25 select-none"
                    />
                  </li>
                )}
              </Fragment>
            )
          })}
        </ul>

        {last && (
          <p className="mt-20 max-w-[60ch] text-[0.85rem] font-light text-stone lg:mt-28">
            Os resultados variam de pessoa para pessoa.
          </p>
        )}
      </div>
    </div>
  )
}

// largura de cada formato na grade de 12 colunas (desktop); no celular, tudo em largura total
const span: Record<ResultItem["layout"], string> = {
  tall: "lg:col-span-4",
  wide: "lg:col-span-6",
  feature: "lg:col-span-8",
  square: "lg:col-span-6",
}
// o segundo de cada par desce ou se desloca: ritmo editorial em vez de grade uniforme
const offset: Record<ResultItem["layout"], string> = {
  tall: "lg:mt-24",
  wide: "lg:mt-16",
  feature: "lg:col-start-5",
  square: "lg:mt-24",
}
// entorno das fotos dissolve no fundo: retratos só em cima/embaixo (o perfil encosta nas laterais),
// testas só nas laterais (os olhos ficam na base), close-ups labiais em todas as bordas, bem estreito
const edges: Record<ResultItem["layout"], { x: boolean; y: boolean }> = {
  tall: { x: false, y: true },
  wide: { x: true, y: false },
  feature: { x: true, y: true },
  square: { x: true, y: true },
}
const edgeWidth: Record<ResultItem["layout"], string> = {
  tall: "[--edge:7%]",
  wide: "[--edge:9%]",
  feature: "[--edge:3%]",
  square: "[--edge:3%]",
}
const sizes: Record<ResultItem["layout"], string> = {
  tall: "(min-width: 1024px) 30vw, 100vw",
  wide: "(min-width: 1024px) 45vw, 100vw",
  feature: "(min-width: 1024px) 60vw, 100vw",
  square: "(min-width: 1024px) 45vw, 100vw",
}

function Result({ item }: { item: ResultItem }) {
  return (
    <figure>
      <div data-media>
        {item.before ? (
          <Compare
            before={item.before}
            after={item.after}
            label={item.label}
            aspect={item.aspect}
            position={item.position}
            sizes={sizes[item.layout]}
            edges={edges[item.layout]}
          />
        ) : (
          <div
            className="relative overflow-hidden"
            style={{ aspectRatio: item.aspect }}
          >
            <Edges {...edges[item.layout]}>
              <Image
                src={item.after.src}
                alt={item.after.alt}
                fill
                unoptimized
                sizes={sizes[item.layout]}
                className="object-cover"
                style={{ objectPosition: item.position }}
              />
            </Edges>
          </div>
        )}
      </div>
      <figcaption
        data-fade
        className="label mt-4 flex items-center gap-3 text-[0.62rem] text-bronze lg:mt-5"
      >
        <span aria-hidden="true" className="h-px w-6 bg-current" />
        {item.label}
      </figcaption>
    </figure>
  )
}
