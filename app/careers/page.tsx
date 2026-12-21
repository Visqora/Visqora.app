import { PageSchema } from '@/components/page-schema'
import { SiteShell, CTA, Button } from '@/components/site'
import { PageHero } from '@/app/pages'
import { Asset } from '@/components/asset'
import { createPageMetadata } from '@/lib/metadata'

export const metadata = createPageMetadata({ title: 'Careers in Business Development', description: 'Join Visqora as a remote, part-time Business Development Intern for a three-month, commission-based internship.', path: '/careers' })

export default function Careers() {
  return <SiteShell><PageSchema path="/careers" name="Careers in Business Development" type="WebPage" />
    <PageHero eyebrow="We’re hiring" asset="developer" title="Grow with Visqora as a *Business Development Intern.*" text="Join our growing team and get hands-on startup experience across sales, marketing, networking and business development.">
      <Button href="https://forms.gle/GAA9BBXbjJXu8qiM9" external>Apply for the internship</Button>
      <Button href="mailto:career@visqora.app" variant="secondary">Ask us a question</Button>
    </PageHero>
    <main className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
      <section aria-labelledby="internship-details" className="glow rounded-[2rem] border-2 border-[#0b1437] bg-white p-8 shadow-[8px_8px_0_#0b1437] sm:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border-2 border-[#0b1437] bg-[#edf9fc]"><Asset name="team" className="h-12 w-12" /></span>
            <div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#3b58ec]">Open role</p><h2 id="internship-details" className="mt-1 text-2xl font-extrabold tracking-[-.045em] text-[#0b1437] sm:text-3xl">Business Development Intern</h2></div>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#eafafe] px-4 py-2 text-sm font-bold text-[#0b1437]"><span className="h-2 w-2 rounded-full bg-[#13b8e0]" /> Applications open</span>
        </div>
        <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Duration', '3 months'],
            ['Work mode', '100% remote'],
            ['Schedule', 'Part-time'],
            ['Openings', '4–5 interns'],
          ].map(([label, value]) => <div key={label} className="rounded-2xl border-2 border-[#0b1437]/10 bg-[#f6fbfd] p-4"><dt className="text-xs font-bold uppercase tracking-[.16em] text-[#5b6478]">{label}</dt><dd className="mt-2 font-heading text-lg font-extrabold text-[#0b1437]">{value}</dd></div>)}
        </dl>
        <div className="mt-4 rounded-2xl border-2 border-[#f3b73f]/50 bg-[#fff9e9] p-4">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#5b6478]">Compensation</p>
          <p className="mt-1 font-heading text-lg font-extrabold text-[#0b1437]">Commission-based no fixed monthly stipend</p>
        </div>
      </section>

      <section className="mt-16 grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-extrabold tracking-[-.04em] text-[#0b1437] sm:text-3xl">What you’ll do</h2>
          <ul className="mt-6 space-y-4 text-base leading-7 text-[#5b6478]">
            {[
              'Find and research potential business clients.',
              'Generate leads and connect with business owners.',
              'Introduce Visqora’s AI and technology solutions.',
              'Build client relationships and follow up on opportunities.',
              'Help acquire new clients.',
            ].map(item => <li key={item} className="flex gap-3"><span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#13b8e0]" />{item}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-extrabold tracking-[-.04em] text-[#0b1437] sm:text-3xl">Who can apply?</h2>
          <ul className="mt-6 space-y-4 text-base leading-7 text-[#5b6478]">
            {[
              'College students and freshers.',
              'People with good communication skills.',
              'Anyone interested in sales, marketing or business development.',
              'Enthusiastic, proactive people who are willing to learn.',
            ].map(item => <li key={item} className="flex gap-3"><span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#13b8e0]" />{item}</li>)}
          </ul>
        </div>
      </section>
      <section className="mt-16 rounded-[2rem] border-2 border-[#0b1437] bg-[#0b1437] p-8 text-white shadow-[6px_6px_0_#13b8e0] sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-10">
        <div><h2 className="text-2xl font-extrabold tracking-[-.04em] sm:text-3xl">Ready to grow with us?</h2><p className="mt-3 leading-7 text-white/65">Apply using the form. Questions? Email <a className="font-bold text-[#13b8e0] underline underline-offset-4" href="mailto:career@visqora.app">career@visqora.app</a>.</p></div>
        <Button href="https://forms.gle/GAA9BBXbjJXu8qiM9" external variant="light" className="mt-6 shrink-0 sm:mt-0">Apply now</Button>
      </section>
    </main>
    <CTA title="Follow the journey" text="See what we’re building and how we think on LinkedIn." />
  </SiteShell>
}
