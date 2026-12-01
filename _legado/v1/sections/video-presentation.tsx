"use client"

import { useState } from "react"
import Image, { type StaticImageData } from "next/image"
import { Play, X } from "lucide-react"

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

/**
 * Capa + player do vídeo de apresentação. Sem `src`, mostra apenas a capa
 * (com aviso discreto) — basta informar o arquivo em site.presentationVideo.
 */
export function VideoPresentation({
  src,
  poster,
  posterAlt,
  title,
  className,
}: {
  src: string | null
  poster: StaticImageData
  posterAlt: string
  title: string
  className?: string
}) {
  const [open, setOpen] = useState(false)

  return (
    <div
      data-about-video
      className={cn(
        "group relative aspect-[9/16] w-full overflow-hidden rounded-[6px] bg-[#2a1f19] shadow-[0_40px_80px_-40px_rgba(29,22,18,0.7)]",
        className
      )}
    >
      <div data-about-video-img className="absolute inset-0">
        <Image
          src={poster}
          alt={posterAlt}
          fill
          quality={90}
          placeholder="blur"
          sizes="(min-width: 1024px) 28rem, 90vw"
          className="object-cover object-[48%_30%] transition-transform duration-[1.6s] ease-editorial group-hover:scale-[1.03]"
        />
      </div>
      {/* véu só na base, para a legenda */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-[#1d1612]/80 to-transparent"
      />

      {src ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="absolute inset-0 flex cursor-pointer items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-inset"
          aria-label={`Assistir: ${title}`}
        >
          <span className="flex size-20 items-center justify-center rounded-full border border-[#f6efe6]/60 bg-[#f6efe6]/15 text-[#f6efe6] backdrop-blur-md transition-transform duration-500 ease-editorial group-hover:scale-110">
            <Play aria-hidden className="ml-1 size-6" strokeWidth={1.25} fill="currentColor" />
          </span>
        </button>
      ) : null}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
        <p className="font-serif text-xl text-[#f6efe6] italic">Dra. Nicoly Campos</p>
        <p className="text-[0.62rem] tracking-[0.24em] text-[#f6efe6]/80 uppercase">
          {src ? "Assistir apresentação" : "Vídeo em breve"}
        </p>
      </div>

      {src ? (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent
            showCloseButton={false}
            className="w-[min(92vw,26rem)] max-w-none gap-0 overflow-hidden rounded-[6px] bg-black p-0 ring-0 sm:max-w-none"
          >
            <DialogTitle className="sr-only">{title}</DialogTitle>
            {/* reprodução só ao abrir; controles nativos */}
            <video
              src={src}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="aspect-[9/16] max-h-[85svh] w-full bg-black object-contain"
            />
            <DialogClose
              className="absolute top-3 right-3 flex size-10 cursor-pointer items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm"
              aria-label="Fechar vídeo"
            >
              <X aria-hidden className="size-5" />
            </DialogClose>
          </DialogContent>
        </Dialog>
      ) : null}
    </div>
  )
}
