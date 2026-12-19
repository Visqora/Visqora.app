import { PendulumStage } from '@/components/pendulum-stage'

// Home hero: full-screen pendulum wipe (components/pendulum-stage.tsx), extending under the glass navbar.
export function Hero() {
  return <section className="relative -mt-[76px] h-[100svh] min-h-[596px] overflow-hidden bg-[#13b8e0]">
    {/* The swinging headlines are visual; the page's heading and summary for search engines and screen readers live here. */}
    <div className="sr-only">
      <h1>Visqora Technologies: AI Product Studio &amp; Software Engineering.</h1>
      <h2>We turn ambitious ideas into intelligent technology.</h2>
      <p>From our own AI and software products (Black Box, Provenyx, AtomQuest and Veylora) to custom AI systems, automation and business software, Visqora Technologies designs and engineers technology built to scale.</p>
    </div>
    <PendulumStage />
    <div aria-hidden className="hero-grain pointer-events-none absolute inset-0 opacity-[.12] mix-blend-multiply" />
  </section>
}
