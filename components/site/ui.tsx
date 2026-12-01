import { Fragment } from "react"

import { buttonVariants } from "@/components/ui/button"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

// Glifo oficial do WhatsApp (Simple Icons, CC0)
export function WhatsAppIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  )
}

export function ArrowIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.25">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  )
}

/** Máscara de bordas em eixos separados (aninhadas, sem mask-composite); largura em --edge. */
export function Edges({ x, y, children }: { x: boolean; y: boolean; children: React.ReactNode }) {
  return (
    <div className={`absolute inset-0 ${x ? "edge-x" : ""}`}>
      <div className={`absolute inset-0 ${y ? "edge-y" : ""}`}>{children}</div>
    </div>
  )
}

export const external = { target: "_blank", rel: "noopener noreferrer" } as const

/** CTA de conversão: sempre "AGENDAR CONSULTA" → WhatsApp oficial. Button shadcn (variante cta) como link. */
export function BookButton({ tone = "gold", className }: { tone?: "gold" | "dark"; className?: string }) {
  return (
    <a
      href={site.whatsapp}
      {...external}
      data-magnetic
      className={cn(buttonVariants({ variant: tone === "dark" ? "cta-dark" : "cta", size: "cta" }), className)}
    >
      <span className="cta-roll">
        <span>Agendar consulta</span>
        <span aria-hidden="true">Agendar consulta</span>
      </span>
      <span className="cta-disc" aria-hidden="true">
        <WhatsAppIcon className="size-[1.1rem]" />
      </span>
      <span className="sr-only"> (abre o WhatsApp)</span>
    </a>
  )
}

export function ExternalLink({ href, className = "", children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={href} {...external} className={className}>
      {children}
    </a>
  )
}

/** Título com linhas mascaradas para o reveal tipográfico. */
export function Lines({ lines, className = "" }: { lines: React.ReactNode[]; className?: string }) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className={`line-mask ${className}`}>
          <span data-line>{line}</span>
        </span>
      ))}
    </>
  )
}

/** Texto dividido em palavras mascaradas (data-w) para sequências palavra a palavra. */
export function Words({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span className="word-mask">
            <span data-w className={className}>
              {w}
            </span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  )
}

export function Eyebrow({ children, dark = false, className }: { children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <p data-fade className={`label flex items-center gap-4 ${className ?? (dark ? "text-gold" : "text-gold-ink")}`}>
      <span data-rule aria-hidden="true" className="h-px w-10 bg-current" />
      {children}
    </p>
  )
}
