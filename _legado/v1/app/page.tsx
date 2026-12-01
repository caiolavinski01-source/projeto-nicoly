import { SiteHeader } from "@/components/layout/site-header"
import { About } from "@/components/sections/about"
import { Hero } from "@/components/sections/hero"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
      </main>
    </>
  )
}
