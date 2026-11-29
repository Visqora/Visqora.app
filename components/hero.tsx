import { PendulumStage } from '@/components/pendulum-stage'

// Home hero: full-screen pendulum wipe (components/pendulum-stage.tsx), extending under the glass navbar.
export function Hero() {
  return <section className="relative -mt-[76px] h-[100svh] min-h-[596px] overflow-hidden bg-[#13b8e0]">
    {/* The swinging headlines are visual; the page's heading and summary for search engines and screen readers live here. */}
    <div className="sr-only">
      <h1>Visqora Technologies: Vision at the core.</h1>
      <h2>Technology that moves businesses forward.</h2>
      <p>Visqora Technologies is an AI and software development company building intelligent AI solutions, custom software, web and mobile applications, and business automation systems for businesses in India and beyond.</p>
    </div>
    <PendulumStage />
    <div aria-hidden className="hero-grain pointer-events-none absolute inset-0 opacity-[.12] mix-blend-multiply" />
  </section>
}
