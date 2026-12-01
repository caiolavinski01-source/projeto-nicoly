import { site } from "@/lib/site"
import { Eyebrow, Words } from "./ui"

/*
 * Apresentação: a frase é distribuída em quatro tempos (afirmação · contexto · princípio · fecho)
 * e revelada em sequência enquanto a seção fica fixa na tela (ScrollTrigger pin + scrub).
 * Sem JS ou com movimento reduzido, tudo aparece de uma vez.
 */
export function Manifesto() {
  const video = site.presentationVideo
  return (
    <section id="apresentacao" data-manifesto aria-label="Apresentação" className="relative z-10 bg-nude">
      <div className="wrap flex min-h-svh flex-col justify-center py-24 lg:h-svh lg:py-0">
        <Eyebrow>Apresentação</Eyebrow>

        <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:items-end">
          <p data-m1 className="display text-[clamp(2rem,4.2vw,4rem)] leading-[1.04] lg:col-span-7">
            <Words text="Naturalidade é o mais fino dos requintes." />
          </p>
          <p data-m2 className="max-w-[30ch] text-[1.02rem] leading-relaxed font-light text-stone lg:col-span-4 lg:col-start-9 lg:pb-2">
            Cada tratamento começa por uma avaliação cuidadosa e segue um único princípio:
          </p>
        </div>

        <p data-m3 className="display mt-8 text-[clamp(3.4rem,14vw,10.5rem)] leading-[0.9] text-gold-ink italic lg:mt-12">
          <Words text="realçar o que" />
          <br />
          <span className="inline-block lg:pl-[28%]">
            <Words text="já é seu," />
          </span>
        </p>

        <div className="mt-6 flex flex-col gap-6 lg:mt-8 lg:flex-row lg:items-center lg:gap-10">
          <span data-m3-rule aria-hidden="true" className="h-px w-24 origin-left bg-gold lg:w-auto lg:flex-1" />
          <p data-m4 className="display text-[clamp(2.6rem,9vw,6rem)] leading-none">
            <Words text="sem excessos." />
          </p>
        </div>

        {video && (
          <div className="mt-12 aspect-video w-full overflow-hidden bg-cocoa lg:hidden">
            {/* vídeo real fornecido pela Dra. Nicoly (site.presentationVideo) */}
            <video src={video.src} poster={video.poster} controls playsInline preload="metadata" className="size-full object-cover" />
          </div>
        )}
      </div>
    </section>
  )
}
