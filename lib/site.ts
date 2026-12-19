// Single source of truth for Visqora contact details and public links.
// To switch to contact@visqora.app once the mailbox is live, change `email` here only.
export const siteContact = {
  email: 'visqora@gmail.com',
  linkedinUrl: 'https://linkedin.com/company/visqora-technologies',
  githubUrl: 'https://github.com/Visqora',
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || 'mailto:visqora@gmail.com?subject=30-minute%20consultation',
  whatsappUrl: process.env.NEXT_PUBLIC_WHATSAPP_URL || '',
  city: 'Mumbai',
  country: 'IN',
} as const
