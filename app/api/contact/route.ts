import { contactLimits, parsePhone, validateContact } from '@/lib/contact'

const fields = ['name', 'email', 'company', 'phone', 'service', 'budget', 'timeline', 'message', 'source'] as const

// Spreadsheets run cells starting with = + - @ as formulas; prefix with ' so they stay plain text.
const cell = (value: unknown, max: number) => {
  const text = String(value ?? '').trim().slice(0, max)
  return /^[=+\-@\t\r]/.test(text) ? `'${text}` : text
}

export async function POST(request: Request) {
  const webhook = process.env.SHEET_WEBHOOK_URL
  if (!webhook) return Response.json({ error: 'Form is not configured.' }, { status: 500 })

  const body = await request.json().catch(() => null)
  if (!body || typeof body !== 'object') return Response.json({ error: 'Invalid request.' }, { status: 400 })

  const errors = validateContact(body)
  if (Object.keys(errors).length) {
    return Response.json({ error: 'Please fix the highlighted fields.', errors }, { status: 400 })
  }

  const row = Object.fromEntries(fields.map((f) => [f, cell(body[f], f === 'message' ? contactLimits.message : 200)]))
  // Save phones in one international format, with the country detected from the number.
  const phone = parsePhone(String(body.phone ?? ''))
  row.phone = phone ? cell(phone.international, 200) : ''
  row.phoneCountry = phone?.country ?? ''

  const res = await fetch(webhook, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...row, submittedAt: new Date().toISOString() }),
  }).catch(() => null)

  if (!res?.ok) return Response.json({ error: 'Could not save your enquiry. Please email us instead.' }, { status: 502 })
  return Response.json({ ok: true })
}
