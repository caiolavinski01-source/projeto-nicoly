import Image from "next/image"

import { buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"
import { BookButton, external, WhatsAppIcon } from "./ui"

const nav = [
  { label: "Sobre", href: "#sobre" },
  { label: "Tratamentos", href: "#tratamentos" },
  { label: "Contato", href: "#contato" },
]

/** Logo original (PNG transparente fornecido pela marca) — nunca redesenhar. */
export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="/images/brand/logo-dra-nicoly-campos.png"
      alt={`${site.name} — Rejuvenescimento facial e corporal`}
      width={347}
      height={86}
      unoptimized
      className={cn("h-auto w-auto", className)}
    />
  )
}

/**
 * Símbolo NC isolado do PNG original: mesmos pixels/traço, reamostrado 4x com borda limpa
 * (sem a franja clara do antisserrilhado). Um arquivo vetorial da marca deixaria ainda mais nítido.
 */
function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/images/brand/simbolo-nc.png"
      alt={site.name}
      width={420}
      height={328}
      unoptimized
      preload
      className={cn("h-auto w-auto", className)}
    />
  )
}

export function SiteHeader() {
  return (
    <header data-header className="site-header fixed inset-x-0 top-0 z-40">
      <div className="wrap flex h-20 items-center justify-between lg:h-24">
        <a
          href="#inicio"
          aria-label={`${site.name} — início`}
          data-logo
          data-intro
          className="shrink-0"
        >
          <LogoMark className="h-13 drop-shadow-[0_1px_2px_rgb(20_12_8/0.35)] lg:h-[4.25rem]" />
        </a>

        <nav
          aria-label="Principal"
          className="flex items-center gap-3 lg:gap-11"
        >
          <ul className="hidden items-center gap-10 lg:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="nav-item link-line label text-[0.72rem] tracking-[0.24em]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.whatsapp}
            {...external}
            className={cn(
              buttonVariants({ variant: "pill", size: "pill" }),
              "header-cta hidden h-11.5 px-5 text-[0.68rem] sm:inline-flex"
            )}
          >
            <WhatsAppIcon className="size-3.5" />
            Agendar
            <span className="sr-only"> consulta (abre o WhatsApp)</span>
          </a>

          {/* menu mobile: Sheet do shadcn */}
          <Sheet>
            <SheetTrigger
              aria-label="Abrir menu"
              className={cn(
                buttonVariants({ variant: "pill", size: "pill-icon" }),
                "lg:hidden"
              )}
            >
              <span aria-hidden="true" className="flex w-4.5 flex-col gap-1.5">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-2/3 self-end bg-current" />
              </span>
            </SheetTrigger>
            <SheetContent
              side="right"
              showCloseButton={false}
              className="overscroll-contain border-0 bg-umber p-0 text-ivory data-[side=right]:w-full data-[side=right]:sm:max-w-md"
            >
              <div className="on-dark flex h-full flex-col px-8 pt-6 pb-10">
                <div className="flex items-center justify-between">
                  <Logo className="h-10" />
                  <SheetClose
                    aria-label="Fechar menu"
                    className={buttonVariants({
                      variant: "pill",
                      size: "pill-icon",
                    })}
                  >
                    <span aria-hidden="true" className="relative block size-4">
                      <span className="absolute top-1/2 left-0 h-px w-full rotate-45 bg-current" />
                      <span className="absolute top-1/2 left-0 h-px w-full -rotate-45 bg-current" />
                    </span>
                  </SheetClose>
                </div>
                <div className="h-14" />
                <SheetTitle className="label text-[0.62rem] text-gold">
                  Menu
                </SheetTitle>
                <ul className="mt-8 space-y-2">
                  {nav.map((item) => (
                    <li key={item.href}>
                      <SheetClose
                        nativeButton={false}
                        render={<a href={item.href} />}
                        className="display block py-1 text-5xl text-ivory"
                      >
                        {item.label}
                      </SheetClose>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <BookButton className="w-full" />
                  <p className="label mt-6 text-[0.6rem] text-ivory/60">
                    {site.locations.join(" · ")}
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </nav>
      </div>
    </header>
  )
}
