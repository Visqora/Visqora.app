import Link from 'next/link'
import { siteContact } from '@/lib/site'

export const definition = 'Visqora Technologies is an AI product studio and software engineering company based in Mumbai, India.'

const questions = [
  ['What is Visqora Technologies?', definition, '/about', 'Meet the founders'],
  ['What services does Visqora provide?', 'We build custom software, AI systems, analytics dashboards, cloud APIs and automations. We also develop our own software products.', '/services', 'Explore all services'],
  ['Where is Visqora based?', 'Our team is based in Mumbai, India.'],
  ['Does Visqora provide AI development services?', 'Yes. We integrate AI into applications for tasks such as extracting information from documents and answering questions about business data.', '/services/ai-solutions', 'AI development'],
  ['Can Visqora build custom AI agents?', 'Yes. We design agents around a specific task, the tools they can use and the decisions that need human approval.', '/work/black-box', 'How Black Box diagnoses agent failures'],
  ['Does Visqora develop web and mobile applications?', 'Yes. We build web and mobile apps and the backend services that connect them to your data.', '/services/web-mobile-apps', 'Web and mobile development'],
  ['Can Visqora automate existing workflows?', 'Yes. We connect tools such as email, CRM and ERP systems so teams can route requests and update records without copying data by hand.', '/services/automation', 'Workflow automation'],
  ['Does Visqora build custom ERP and CRM software?', 'Yes. We can build around your inventory, order management or sales processes. For e-commerce teams, we also develop AtomQuest.', '/work/atomquest', 'Explore AtomQuest'],
  ['Does Visqora work with startups?', 'Yes. We help startups define a first release, build it and plan for growth.', '/services/backend-cloud', 'Backend and cloud engineering'],
  ['How can businesses contact Visqora?', `Email ${siteContact.email} or send a project enquiry through our website.`, '/contact', 'Contact Visqora'],
  ['How do I start a project?', 'First, share the problem, who it affects and what success looks like. Next, meet with us to review your workflow. Together we agree on the scope and a way to test the first release.'],
] as const

export function FAQ() {
  return <section id="faq" className="mx-auto max-w-4xl px-5 py-20 text-[#0b1437]">
    <h2 className="mb-8 text-4xl font-extrabold">Working with Visqora</h2>
    {questions.map(([question, answer, href, label]) => <div key={question} className="border-t border-[#0b1437]/15 py-5">
      <h3 className="text-lg font-bold">{question}</h3>
      <p className="mt-2 leading-relaxed">{answer} {href && <Link className="text-[#3b58ec] underline" href={href}>{label}</Link>}</p>
    </div>)}
  </section>
}
