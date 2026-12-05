// The shape of one demo in the catalog.
// Om's Payload CMS uses the same field names, so data from the CMS can drop straight in later.

// Controlled lists from the requirements doc, Section 5.1 (technologies) and 5.2 (industries).
// Do not add names that are not in the doc.
export const TECHNOLOGIES = [
  'Generative AI',
  'LLM',
  'RAG',
  'Agentic AI',
  'AI/ML',
  'Computer Vision',
] as const

export const INDUSTRIES = [
  'Cross-industry',
  'Manufacturing',
  'Warehousing and Logistics',
  'Supply Chain and Distribution',
  'Consumer Goods and FMCG',
  'Food and Beverage',
  'Financial Services',
  'Insurance',
  'Healthcare',
  'Telecom',
  'Agriculture',
  'Construction and Real Estate',
  'Energy and Utilities',
  'Retail',
  'Education',
  'Security and Surveillance',
] as const

export type Technology = (typeof TECHNOLOGIES)[number]
export type Industry = (typeof INDUSTRIES)[number]

// Lists for the two other dropdowns. The CMS (src/collections/Demos.ts) imports these too,
// so the website and the CMS always use the same values.
export const DEMO_STATUSES = ['live', 'coming_soon', 'retired'] as const
export const LEAD_CAPTURE_OPTIONS = ['required', 'optional', 'off'] as const

export type DemoStatus = (typeof DEMO_STATUSES)[number] // 'live' | 'coming_soon' | 'retired'
export type LeadCapture = (typeof LEAD_CAPTURE_OPTIONS)[number] // 'required' | 'optional' | 'off'

/** The most technologies one demo may have. Used by the CMS check. */
export const MAX_TECHNOLOGIES = 6

export type Demo = {
  slug: string
  name: string
  tagline: string
  /** Up to 6 technologies. */
  technologies: Technology[]
  industries: Industry[]
  status: DemoStatus
  featured: boolean
  clearance_confirmed: boolean
  demo_url?: string
  video_url?: string
  brochure_url?: string
  redirect_from?: string
  lead_capture: LeadCapture
  noindex: boolean
}
