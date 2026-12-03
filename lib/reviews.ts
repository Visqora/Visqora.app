import type { GlobeTestimonial } from '@/components/ui/testimonial-globe'

// Real client reviews shown on the review globe. Only add reviews you have permission to publish.
// lat/lng place the pin (south and west are negative). image must be a square portrait under /public:
// the site's Content-Security-Policy (img-src 'self') blocks images from other domains.
// Example:
// { id: 'acme-mumbai', quote: 'Short quote.', name: 'Full Name', role: 'Role', company: 'Company',
//   city: 'Mumbai', country: 'IN', lat: 19.08, lng: 72.88, image: '/reviews/full-name.jpg', rating: 5 },
export const reviews: GlobeTestimonial[] = []

// Fictional sample data from the component demo. Shown in local development only, so the section can be
// previewed before real reviews exist; never rendered in production. Portraits use a local placeholder.
export const sampleReviews: GlobeTestimonial[] = [
  { id: 'london', quote: 'We replaced three spreadsheets with one shared board. Everyone finally works from the same numbers.', name: 'Tom Whitfield', role: 'Head of Operations', company: 'Halden Freight', city: 'London', country: 'GB', lat: 51.51, lng: -0.13, image: '/placeholder-user.jpg', rating: 5, tone: 1 },
  { id: 'sao-paulo', quote: 'Our support team switched over in a single afternoon. Customers noticed the faster replies before we announced anything.', name: 'Renata Alves', role: 'Customer Care Lead', company: 'Serra Saúde', city: 'São Paulo', country: 'BR', lat: -23.55, lng: -46.63, image: '/placeholder-user.jpg', rating: 5, tone: 2 },
  { id: 'toronto', quote: 'Setup took less time than our weekly stand-up. It quietly became the tool everyone opens first.', name: 'Claire Donovan', role: 'Engineering Manager', company: 'Northpine', city: 'Toronto', country: 'CA', lat: 43.65, lng: -79.38, image: '/placeholder-user.jpg', rating: 4, tone: 3 },
  { id: 'san-francisco', quote: 'The API was the easiest integration we shipped this year. Two engineers had it live within a week.', name: 'Daniel Ferreira', role: 'CTO', company: 'Fogline Labs', city: 'San Francisco', country: 'US', lat: 37.78, lng: -122.42, image: '/placeholder-user.jpg', rating: 5, tone: 4 },
  { id: 'sydney', quote: 'I run a small studio, so I need tools that stay out of the way. This one does, and our clients like the reports.', name: 'Ethan Cruz', role: 'Founder', company: 'Saltwater Studio', city: 'Sydney', country: 'AU', lat: -33.87, lng: 151.21, image: '/placeholder-user.jpg', rating: 5, tone: 5 },
  { id: 'seoul', quote: 'Designers and engineers now review the same thing in one place. Handoffs that took days happen in one thread.', name: 'Jiho Shin', role: 'Design Lead', company: 'Maru Commerce', city: 'Seoul', country: 'KR', lat: 37.57, lng: 126.98, image: '/placeholder-user.jpg', rating: 4, tone: 1 },
  { id: 'singapore', quote: 'Onboarding a new client used to mean a week of calls. Now most of them are set up before our first meeting.', name: 'Sophie Laurent', role: 'Client Success Director', company: 'Tidewell', city: 'Singapore', country: 'SG', lat: 1.28, lng: 103.83, image: '/placeholder-user.jpg', rating: 5, tone: 2 },
  { id: 'mumbai', quote: 'The reports are clear enough to share with leadership as they are. That alone saves my team hours every month.', name: 'Ananya Iyer', role: 'Head of Data', company: 'Monsoon Analytics', city: 'Mumbai', country: 'IN', lat: 19.08, lng: 72.88, image: '/placeholder-user.jpg', rating: 5, tone: 3 },
  { id: 'nairobi', quote: 'Our field teams log every visit from their phones now. The numbers reach head office the same day.', name: 'Wanjiru Kamau', role: 'Operations Director', company: 'Kilele Pay', city: 'Nairobi', country: 'KE', lat: -1.29, lng: 36.82, image: '/placeholder-user.jpg', rating: 5, tone: 4 },
  { id: 'cape-town', quote: 'We run stores in four cities and the dashboard keeps them in step. Support answers quickly, day or night.', name: 'Ruan Botha', role: 'COO', company: 'Tablecloth Retail', city: 'Cape Town', country: 'ZA', lat: -33.93, lng: 18.42, image: '/placeholder-user.jpg', rating: 4, tone: 5 },
]
