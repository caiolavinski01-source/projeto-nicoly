"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { ArrowUpRight, Menu } from "lucide-react"

import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useActiveSection } from "@/hooks/use-active-section"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"
import logo from "@/public/images/brand/logo-dra-nicoly-campos.png"

const sectionIds = site.nav.map((item) => item.href.slice(1))

const lightHeader = {
  "--header-fg": "#5c4b41",
  "--header-active": "#44372f",
  "--cta-bg": "#44372f",
  "--cta-fg": "#f8f5f0",
  "--cta-hover": "#8a6a44",
} as React.CSSProperties

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-500 animate-in fade-in slide-in-from-top-2 motion-reduce:animate-none",
        scrolled
          ? "bg-ivory/90 shadow-[0_1px_0_rgb(68_55_47/0.08)] backdrop-blur-md"
          : "bg-transparent"
      )}
      // no topo, as cores seguem a ambientação do slide ativo do Hero (variáveis no <html>);
      // com a página rolada, o fundo é claro e as cores voltam ao padrão escuro
      style={{ animationDuration: "900ms", ...(scrolled ? lightHeader : {}) }}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-10 lg:grid lg:h-28 lg:grid-cols-[1fr_auto_1fr] lg:gap-8 lg:px-12 xl:px-16">
        {/* logo oficial (monograma + nome + slogan) — proporção original, sem recriação */}
        <a
          href="#inicio"
          className="justify-self-start outline-offset-4 focus-visible:outline-2 focus-visible:outline-gold"
        >
          <Image
            src={logo}
            alt={`${site.name} — ${site.specialty}`}
            loading="eager"
            className="h-[52px] w-auto lg:h-14 xl:h-[76px]"
          />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-11">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={
                    active === item.href.slice(1) ? "location" : undefined
                  }
                  className="link-line pb-1.5 text-[0.7rem] font-semibold tracking-[0.22em] text-[var(--header-fg)] uppercase transition-colors duration-300 [--line:var(--gold)] hover:text-[var(--header-active)] aria-[current]:text-[var(--header-active)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="group hidden h-12 items-center gap-2.5 justify-self-end bg-[var(--cta-bg)] px-7 text-[0.68rem] font-semibold tracking-[0.24em] text-[var(--cta-fg)] uppercase transition-colors duration-500 outline-offset-4 hover:bg-[var(--cta-hover)] focus-visible:outline-2 focus-visible:outline-gold lg:inline-flex"
        >
          Agendar
          <ArrowUpRight
            aria-hidden
            className="size-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
          <span className="sr-only">(abre o WhatsApp em nova aba)</span>
        </a>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className="-mr-2 inline-flex size-11 items-center justify-center text-[var(--header-active)] lg:hidden"
            aria-label="Abrir menu"
          >
            <Menu aria-hidden className="size-6" strokeWidth={1.25} />
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-full border-none bg-ivory px-8 pt-24 pb-10 sm:max-w-sm"
          >
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <nav aria-label="Menu móvel">
              <ul className="flex flex-col gap-5">
                {site.nav.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={
                        active === item.href.slice(1) ? "location" : undefined
                      }
                      className="font-serif text-4xl font-light text-cocoa transition-colors aria-[current]:text-gold-deep aria-[current]:italic"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto flex flex-col gap-6">
              <span aria-hidden className="h-px w-12 bg-gold" />
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center gap-3 bg-cocoa text-[0.7rem] font-semibold tracking-[0.26em] text-ivory uppercase"
              >
                Agendar avaliação
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center text-[0.72rem] font-medium tracking-[0.2em] text-taupe uppercase"
              >
                {site.instagramHandle}
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
