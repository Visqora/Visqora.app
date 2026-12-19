'use client'

import { Button } from '@/components/site'
import { contactLimits, parsePhone, validateContact, type ContactErrors, type ContactField } from '@/lib/contact'
import { siteContact } from '@/lib/site'
import { useState } from 'react'

const emailAddress = siteContact.email

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')
  const [errors, setErrors] = useState<ContactErrors>({})
  const [phoneCountry, setPhoneCountry] = useState('')

  function showErrors(form: HTMLFormElement, next: ContactErrors) {
    setErrors(next)
    const first = (['name', 'email', 'company', 'phone', 'message'] as const).find((f) => next[f])
    if (first) form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const invalid = validateContact(data)
    if (Object.keys(invalid).length) {
      setStatus('idle')
      return showErrors(form, invalid)
    }
    setErrors({})
    setStatus('sending')
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // source = ?ref= from outbound email links, so the sheet shows which enquiries came from outreach.
      body: JSON.stringify({ ...data, source: new URLSearchParams(location.search).get('ref') ?? '' }),
    }).catch(() => null)
    if (res?.ok) {
      form.reset()
      setPhoneCountry('')
      setStatus('sent')
    } else {
      const body = await res?.json().catch(() => null)
      if (body?.errors) showErrors(form, body.errors)
      setError(body?.error ?? 'Something went wrong.')
      setStatus('error')
    }
  }

  // Once a field has an error, re-check it as the user types so the message clears as soon as it's fixed.
  function handleChange(event: React.FormEvent<HTMLFormElement>) {
    const input = event.target as HTMLInputElement
    const field = input.name as ContactField
    if (field === 'phone') setPhoneCountry(parsePhone(input.value)?.country ?? '')
    if (!errors[field]) return
    setErrors((prev) => ({ ...prev, [field]: validateContact(Object.fromEntries(new FormData(event.currentTarget)))[field] }))
  }

  const fieldClass = 'mt-2 w-full rounded-xl border-2 border-[#0b1437]/12 bg-[#fff] px-4 py-3 font-normal outline-none transition placeholder:text-[#9aa5ba] hover:border-[#0b1437]/30 focus:border-[#3b58ec] focus:bg-white focus:shadow-[3px_3px_0_#3b58ec] aria-[invalid=true]:border-[#c0392b]'
  const invalid = (field: ContactField) => ({ 'aria-invalid': !!errors[field], 'aria-describedby': errors[field] ? `${field}-error` : undefined })
  const fieldError = (field: ContactField) => errors[field] && <span id={`${field}-error`} className="mt-1.5 block text-xs font-semibold text-[#c0392b]">{errors[field]}</span>

  return (
    <form onSubmit={handleSubmit} onChange={handleChange} noValidate className="glow rounded-[2rem] border-2 border-[#0b1437] bg-white p-6 shadow-[8px_8px_0_#0b1437] sm:p-10">
      <p className="mb-6 font-heading text-2xl font-extrabold tracking-[-.04em] text-[#0b1437]">Tell us what&apos;s <span className="font-accent text-[#3b58ec]">slowing you down.</span></p>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">Name*<input name="name" autoComplete="name" required maxLength={contactLimits.name} className={fieldClass} placeholder="Your name" {...invalid('name')} />{fieldError('name')}</label>
        <label className="text-sm font-semibold">Email*<input name="email" autoComplete="email" required type="email" maxLength={contactLimits.email} className={fieldClass} placeholder="you@company.com" {...invalid('email')} />{fieldError('email')}</label>
        <label className="text-sm font-semibold">Company<input name="company" autoComplete="organization" maxLength={contactLimits.company} className={fieldClass} placeholder="Company name" {...invalid('company')} />{fieldError('company')}</label>
        <label className="text-sm font-semibold">Phone<input name="phone" autoComplete="tel" type="tel" inputMode="tel" maxLength={contactLimits.phone} className={fieldClass} placeholder="+91 98765 43210" {...invalid('phone')} />{fieldError('phone') || (phoneCountry && <span className="mt-1.5 block text-xs font-semibold text-[#168963]">✓ {phoneCountry} number</span>)}</label>
      </div>
      <label className="mt-5 block text-sm font-semibold">What can we help with?
        <select name="service" className={fieldClass}>
          <option>Not sure yet</option>
          <option>Product demo (Black Box / Provenyx / AtomQuest / Veylora)</option>
          <option>Web &amp; mobile apps</option>
          <option>AI solutions</option>
          <option>Data &amp; analytics</option>
          <option>Workflow automation</option>
          <option>Backend, APIs &amp; cloud</option>
        </select>
      </label>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">Approximate budget
          <select name="budget" className={fieldClass} defaultValue="">
            <option value="">Prefer to discuss</option>
            <option>Under ₹1L / $1.5k</option>
            <option>₹1L – ₹3L / $1.5k – $4k</option>
            <option>₹3L – ₹8L / $4k – $10k</option>
            <option>₹8L+ / $10k+</option>
          </select>
        </label>
        <label className="text-sm font-semibold">Expected timeline
          <select name="timeline" className={fieldClass} defaultValue="">
            <option value="">Flexible</option>
            <option>ASAP (within 2 weeks)</option>
            <option>1 – 2 months</option>
            <option>3+ months</option>
            <option>Just exploring</option>
          </select>
        </label>
      </div>
      <label className="mt-5 block text-sm font-semibold">Tell us a little more*<textarea name="message" required rows={5} maxLength={contactLimits.message} className={`${fieldClass} resize-none`} placeholder="What are you trying to build, fix or automate?" {...invalid('message')} />{fieldError('message')}</label>
      <Button type="submit" className="mt-7 w-full">{status === 'sending' ? 'Sending…' : 'Send enquiry'}</Button>
      {status === 'sent' && <p role="status" className="mt-4 rounded-xl border-2 border-[#168963]/25 bg-[#168963]/5 p-4 text-sm font-semibold leading-6 text-[#168963]">Enquiry received. What happens next: we review your note and reply within 24 hours → suggest a short discovery call → share a practical scope and estimate.</p>}
      {status === 'error' && <p role="alert" className="mt-3 text-sm font-semibold text-[#c0392b]">{error} You can also email us at <a className="underline" href={`mailto:${emailAddress}`}>{emailAddress}</a>.</p>}
    </form>
  )
}
