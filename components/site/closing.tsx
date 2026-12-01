import { Separator } from "@/components/ui/separator"
import { site } from "@/lib/site"
import { Logo } from "./header"
import { BookButton, ExternalLink, Lines, WhatsAppIcon } from "./ui"

export function Closing() {
  return (
    <section id="contato" data-section aria-labelledby="contato-title" className="on-dark relative z-10 overflow-hidden bg-umber text-ivory">
      {/* a mesma luz âmbar do hero fecha a página */}
      <div
        aria-hidden="true"
        data-glow-close
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(42%_50%_at_50%_58%,rgb(197_164_119/0.18),transparent_72%)]"
      />
      <div className="wrap relative flex min-h-svh flex-col items-center justify-center py-24 text-center">
        <p data-fade className="label flex items-center gap-4 text-gold">
          <span data-rule aria-hidden="true" className="h-px w-10 bg-current" />
          Agendamento
          <span data-rule aria-hidden="true" className="h-px w-10 bg-current" />
        </p>
        <h2 id="contato-title" className="display mt-10 text-[clamp(3.1rem,13vw,9.5rem)] leading-[0.92]">
          <Lines lines={["O seu cuidado", <em key="e" className="text-gold">começa com</em>, "uma conversa."]} />
        </h2>
        <div data-fade className="mt-12 w-full sm:w-auto lg:mt-14">
          <BookButton className="w-full sm:w-auto" />
        </div>
        <p data-fade className="label mt-8 text-[0.6rem] text-ivory/60">
          {site.locations.join(" · ")}
        </p>
      </div>
    </section>
  )
}

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative z-10 bg-ivory">
      <div className="wrap py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <Logo className="h-14 lg:h-16" />
          </div>
          <div className="text-sm md:col-span-3 md:col-start-7">
            <p className="label text-[0.6rem] text-gold-ink">Atendimento</p>
            <ul className="mt-4 space-y-1.5 text-cocoa">
              {site.locations.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
          <div className="text-sm md:col-span-3">
            <p className="label text-[0.6rem] text-gold-ink">Contato</p>
            <ul className="mt-2 text-cocoa">
              <li>
                <ExternalLink href={site.whatsapp} className="link-line">
                  <WhatsAppIcon className="size-3.5" /> WhatsApp
                </ExternalLink>
              </li>
              <li>
                <ExternalLink href={site.instagram} className="link-line">
                  {site.instagramHandle}
                </ExternalLink>
              </li>
            </ul>
          </div>
        </div>
        <Separator className="mt-14 bg-hair" />
        <div className="flex flex-col gap-3 pt-6 text-xs text-stone md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name} · {site.role}
            {site.registry ? ` · ${site.registry}` : ""}
          </p>
          <a href="#inicio" className="link-line label self-start text-[0.58rem] text-cocoa md:self-auto">
            Voltar ao topo
          </a>
        </div>
      </div>
    </footer>
  )
}

/** WhatsApp flutuante: disco dourado com o glifo oficial, halo discreto; no desktop abre um rótulo no hover. */
export function FloatingWhatsApp() {
  return (
    <a data-float href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Agendar consulta pelo WhatsApp" className="wa-float">
      <span className="wa-disc">
        <WhatsAppIcon className="size-[1.3rem]" />
      </span>
      <span className="wa-label label text-[0.6rem]" aria-hidden="true">
        <span>Agendar pelo WhatsApp</span>
      </span>
    </a>
  )
}
