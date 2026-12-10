'use client'

import { Button } from '@/components/site'
import { useState } from 'react'

const emailAddress = 'visqora@gmail.com'

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    setStatus('sending')
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // source = ?ref= from outbound email links, so the sheet shows which enquiries came from outreach.
      body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), source: new URLSearchParams(location.search).get('ref') ?? '' }),
    }).catch(() => null)
    if (res?.ok) {
      form.reset()
      setStatus('sent')
    } else {
      setError((await res?.json().catch(() => null))?.error ?? 'Something went wrong.')
      setStatus('error')
    }
  }

  const fieldClass = 'mt-2 w-full rounded-xl border-2 border-[#0b1437]/12 bg-[#fff] px-4 py-3 font-normal outline-none transition placeholder:text-[#9aa5ba] hover:border-[#0b1437]/30 focus:border-[#3b58ec] focus:bg-white focus:shadow-[3px_3px_0_#3b58ec]'

  return (
    <form onSubmit={handleSubmit} className="glow rounded-[2rem] border-2 border-[#0b1437] bg-white p-6 shadow-[8px_8px_0_#0b1437] sm:p-10">
      <p className="mb-6 font-heading text-2xl font-extrabold tracking-[-.04em] text-[#0b1437]">Tell us what&apos;s <span className="font-accent text-[#3b58ec]">slowing you down.</span></p>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">Name*<input name="name" autoComplete="name" required className={fieldClass} placeholder="Your name" /></label>
        <label className="text-sm font-semibold">Email*<input name="email" autoComplete="email" required type="email" className={fieldClass} placeholder="you@company.com" /></label>
        <label className="text-sm font-semibold">Company<input name="company" autoComplete="organization" className={fieldClass} placeholder="Company name" /></label>
        <label className="text-sm font-semibold">Phone<input name="phone" autoComplete="tel" type="tel" className={fieldClass} placeholder="+91 ..." /></label>
      </div>
      <label className="mt-5 block text-sm font-semibold">What can we help with?
        <select name="service" className={fieldClass}>
          <option>Not sure yet</option>
          <option>Web & mobile apps</option>
          <option>AI solutions</option>
          <option>Data & analytics</option>
          <option>Workflow automation</option>
          <option>Backend, APIs & cloud</option>
        </select>
      </label>
      <label className="mt-5 block text-sm font-semibold">Tell us a little more*<textarea name="message" required rows={5} className={`${fieldClass} resize-none`} placeholder="What are you trying to improve?" /></label>
      <Button type="submit" className="mt-7 w-full">{status === 'sending' ? 'Sending…' : 'Send enquiry'}</Button>
      {status === 'sent' && <p role="status" className="mt-3 text-sm font-semibold text-[#168963]">Thanks! We&apos;ve received your enquiry and will get back to you soon.</p>}
      {status === 'error' && <p role="alert" className="mt-3 text-sm font-semibold text-[#c0392b]">{error} You can also email us at <a className="underline" href={`mailto:${emailAddress}`}>{emailAddress}</a>.</p>}
    </form>
  )
}