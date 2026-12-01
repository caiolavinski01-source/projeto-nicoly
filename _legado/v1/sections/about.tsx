import { ArrowRight } from "lucide-react"

import { AboutMotion } from "@/components/animations/about-motion"
import { VideoPresentation } from "@/components/sections/video-presentation"
import { site } from "@/lib/site"
// capa: foto real da Dra. no consultório (versão HD, sem os indicadores do Instagram)
import capa from "@/public/images/nicoly/sobre/nicoly-consultorio-capa.jpg"

export function About() {
  return (
    <AboutMotion
      id="sobre"
      aria-labelledby="sobre-title"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#efe3d4_0%,#e5d2bc_100%)] py-20 sm:py-24 lg:py-32"
    >
      {/* bloco de profundidade em madeira escura atrás do vídeo (contraste claro/escuro) */}
      <div
        data-about-depth
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[linear-gradient(160deg,#3a2c23_0%,#241a15_100%)] sm:h-[40rem] lg:inset-y-[14%] lg:right-auto lg:h-auto lg:w-[42%]"
      />

      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-12 xl:px-16">
        {/* vídeo */}
        <div className="mx-auto w-full max-w-[22rem] sm:max-w-[24rem] lg:col-span-5 lg:max-w-[27rem]">
          <VideoPresentation
            src={site.presentationVideo}
            poster={capa}
            posterAlt="Dra. Nicoly Campos em seu consultório"
            title="Vídeo de apresentação da Dra. Nicoly Campos"
          />
        </div>

        {/* sobre mim */}
        <div className="lg:col-span-6 lg:col-start-7">
          <div data-about-fade className="flex items-center gap-4">
            <span aria-hidden className="h-px w-10 bg-[#a88352]" />
            <p className="text-[0.7rem] font-medium tracking-[0.3em] text-taupe uppercase">
              Sobre mim
            </p>
          </div>

          <h2
            id="sobre-title"
            className="mt-6 font-serif text-[clamp(2.8rem,11vw,5.5rem)] leading-[0.95] font-light tracking-[-0.02em] text-cocoa"
          >
            <span data-about-line className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <span className="block">
                Prazer, sou <em className="text-gold-deep">Nicoly.</em>
              </span>
            </span>
          </h2>

          <div className="mt-8 max-w-[34rem] space-y-5 text-[0.98rem] leading-relaxed text-taupe lg:text-[1.05rem]">
            <p data-about-fade className="font-serif text-[1.35rem] leading-snug text-cocoa lg:text-[1.5rem]">
              Meu trabalho vai além da estética. Acredito que cada pessoa possui uma
              beleza única, que merece ser valorizada com cuidado, conhecimento e
              naturalidade.
            </p>
            <p data-about-fade>
              Minha atuação é voltada ao rejuvenescimento facial e corporal, com atenção
              individualizada, responsabilidade e respeito às características de cada
              paciente.
            </p>
          </div>

          <blockquote
            data-about-fade
            className="mt-9 max-w-[34rem] border-l border-gold pl-6 font-serif text-[1.45rem] leading-snug text-gold-deep italic lg:text-[1.65rem]"
          >
            Meu propósito é cuidar de pessoas, valorizando sua essência em cada detalhe.
          </blockquote>

          {/* informações confirmadas no perfil profissional */}
          <dl
            data-about-fade
            className="mt-10 grid max-w-[34rem] gap-y-4 border-t border-cocoa/15 pt-6 text-[0.68rem] tracking-[0.2em] uppercase sm:grid-cols-2 sm:gap-x-8"
          >
            <div>
              <dt className="text-taupe/80">Atuação</dt>
              <dd className="mt-1.5 font-medium text-cocoa">{site.role}</dd>
            </div>
            <div>
              <dt className="text-taupe/80">Atendimento</dt>
              <dd className="mt-1.5 font-medium text-cocoa">
                {site.locations.join(" · ")}
              </dd>
            </div>
          </dl>

          <div
            data-about-fade
            className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between lg:max-w-[34rem]"
          >
            <p aria-label={site.name} className="font-serif text-[2rem] leading-none whitespace-nowrap text-cocoa italic">
              Dra. Nicoly Campos
              <span aria-hidden className="mt-3 block h-px w-16 bg-gold" />
            </p>
            <a
              href="#tratamentos"
              className="group inline-flex h-14 items-center justify-center gap-3 border border-cocoa/40 px-8 text-[0.7rem] font-medium tracking-[0.24em] whitespace-nowrap text-cocoa uppercase transition-colors duration-500 outline-offset-4 hover:bg-cocoa hover:text-ivory focus-visible:outline-2 focus-visible:outline-gold"
            >
              Conheça minha abordagem
              <ArrowRight aria-hidden className="size-4 transition-transform duration-500 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </AboutMotion>
  )
}
