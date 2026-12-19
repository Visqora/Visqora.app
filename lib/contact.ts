// Contact form rules, shared by the form (instant feedback) and /api/contact (the real gate).

import { parsePhoneNumberFromString } from 'libphonenumber-js/max'

export const contactLimits = { name: 100, email: 200, company: 200, phone: 25, budget: 80, timeline: 80, message: 5000 } as const

// Numbers typed without a country code (no + or 00) are read as Indian numbers.
export const defaultPhoneCountry = 'IN'

const regionNames = new Intl.DisplayNames(['en'], { type: 'region' })

// Works out the country from the number itself (+44 → United Kingdom, +1 415 → United States, 98765… → India).
// Returns null when the number isn't a real, dialable number for any country.
export function parsePhone(input: string) {
  // Drop spacing and punctuation people type, e.g. "(+91) 98765-43210"; what's left must be digits with an optional + or 00.
  const digits = input.replace(/[\s\-().]/g, '')
  if (!/^\+?\d+$/.test(digits)) return null
  const number = parsePhoneNumberFromString(digits.replace(/^00/, '+'), defaultPhoneCountry)
  if (!number?.isValid()) return null
  return {
    international: number.formatInternational(), // +91 98765 43210
    country: number.country ? (regionNames.of(number.country) ?? number.country) : 'International',
  }
}

export type ContactField = 'name' | 'email' | 'company' | 'phone' | 'message'
export type ContactErrors = Partial<Record<ContactField, string>>

const text = (value: unknown) => String(value ?? '').trim()

export function validateContact(data: Record<string, unknown>): ContactErrors {
  const errors: ContactErrors = {}
  const name = text(data.name)
  const email = text(data.email)
  const company = text(data.company)
  const phone = text(data.phone)
  const message = text(data.message)

  if (!name) errors.name = 'Please enter your name.'
  else if (name.length < 2 || !/\p{L}/u.test(name)) errors.name = 'Please enter a valid name.'
  else if (name.length > contactLimits.name) errors.name = `Name must be under ${contactLimits.name} characters.`

  if (!email) errors.email = 'Please enter your email.'
  else if (email.length > contactLimits.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'Please enter a valid email, like you@company.com.'

  if (company.length > contactLimits.company) errors.company = `Company must be under ${contactLimits.company} characters.`

  // Optional; when given it must be a real number for some country.
  if (phone && (phone.length > contactLimits.phone || !parsePhone(phone))) errors.phone = "We couldn't recognise this number. Check it, or add your country code (like +44 for the UK)."

  if (!message) errors.message = 'Please tell us a little about what you need.'
  else if (message.length < 10) errors.message = 'Please add a little more detail (at least 10 characters).'
  else if (message.length > contactLimits.message) errors.message = `Message must be under ${contactLimits.message} characters.`

  return errors
}
