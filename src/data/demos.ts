import type { Demo, Industry, Technology } from '@/types/demo'

// The 18 demos from the approved design (DemoCentral_18_demos.html).
// Names, technologies and industries come from the requirements doc, Section 5.3.
// Later this file will be replaced by data from Om's CMS.
//
// TODO: the taglines of the first 5 demos come from the first approved design.
//       The other 13 taglines are DRAFTS written from the doc's notes: marketing must approve them.
// clearance_confirmed: true only for the 3 live demos the team cleared (2026-12-07).
// TODO: confirm `lead_capture` values with the team; the design does not say, so these are placeholders.

/** Builds one demo with the shared placeholder values, so each entry below stays short. */
function demo(d: {
  slug: string
  name: string
  tagline: string
  technologies: Technology[]
  industries: Industry[]
  featured?: boolean
  status?: Demo['status']
  demo_url?: string
  clearance_confirmed?: boolean
}): Demo {
  return {
    status: 'coming_soon',
    clearance_confirmed: false, // not cleared unless the entry below says so
    lead_capture: 'required', // TODO: placeholder
    noindex: false,
    ...d,
    featured: d.featured ?? false,
  }
}

export const demos: Demo[] = [
  demo({
    slug: 'vision-count-ai',
    name: 'Vision Count AI',
    tagline: 'Counts people, products or objects in images and video feeds.',
    technologies: ['Computer Vision', 'AI/ML'],
    industries: [
      'Warehousing and Logistics',
      'Manufacturing',
      'Supply Chain and Distribution',
      'Consumer Goods and FMCG',
      'Food and Beverage',
      'Agriculture',
    ],
    featured: true,
  }),
  demo({
    slug: 'vision-inspect-ai',
    name: 'Vision Inspect AI',
    tagline: 'Spots visual defects on production lines before products ship.',
    technologies: ['Computer Vision', 'AI/ML'],
    industries: [
      'Manufacturing',
      'Food and Beverage',
      'Consumer Goods and FMCG',
      'Warehousing and Logistics',
    ],
    featured: true,
  }),
  demo({
    slug: 'spatial-iq-ai',
    name: 'Spatial IQ AI',
    tagline: 'Measures storage and floor space from camera images.',
    technologies: ['Computer Vision'],
    industries: ['Warehousing and Logistics', 'Construction and Real Estate'],
  }),
  demo({
    slug: 'arch-plan-ai',
    name: 'Arch Plan AI',
    tagline: 'Turns floor plan images into editable CAD drawings.',
    technologies: ['Computer Vision'],
    industries: ['Construction and Real Estate'],
  }),
  demo({
    slug: 'safety-ppe-detection',
    name: 'Safety PPE Detection',
    tagline: 'Checks that workers wear helmets, vests and other safety gear.',
    technologies: ['Computer Vision'],
    industries: [
      'Manufacturing',
      'Warehousing and Logistics',
      'Construction and Real Estate',
      'Energy and Utilities',
    ],
  }),
  demo({
    slug: 'intrusion-detection-system',
    name: 'Intrusion Detection System',
    tagline: 'Detects people entering restricted areas on CCTV in real time.',
    technologies: ['Computer Vision'],
    industries: ['Security and Surveillance', 'Warehousing and Logistics', 'Manufacturing'],
  }),
  demo({
    slug: 'predictive-maintenance',
    name: 'Predictive Maintenance',
    tagline: 'Flags early signs of equipment failure from sensor data.',
    technologies: ['AI/ML'],
    industries: ['Manufacturing', 'Energy and Utilities', 'Healthcare'],
  }),
  demo({
    slug: 'intelligent-document-automation',
    name: 'Intelligent Document Automation',
    tagline: 'Extracts and checks data from invoices, forms and contracts.',
    technologies: ['Generative AI', 'LLM', 'Computer Vision'],
    industries: [
      'Cross-industry',
      'Financial Services',
      'Insurance',
      'Healthcare',
      'Supply Chain and Distribution',
    ],
    featured: true,
  }),
  demo({
    slug: 'ai-search-engine',
    name: 'AI Search Engine',
    tagline: 'Finds answers across company documents in plain language.',
    technologies: ['LLM', 'RAG'],
    industries: ['Cross-industry', 'Education'],
    featured: true,
    // Live: cleared by the team (confirmed 2026-12-07); matches the CMS.
    status: 'live',
    clearance_confirmed: true,
    demo_url: 'https://democentral.ai/demo/ai-search-engine',
  }),
  demo({
    slug: 'cash-flow-ai-agents',
    name: 'Cash Flow AI Agents',
    tagline: 'AI agents that track, forecast and report on cash flow.',
    technologies: ['Agentic AI', 'LLM', 'RAG'],
    industries: ['Financial Services', 'Manufacturing', 'Supply Chain and Distribution'],
    featured: true,
    // Live: cleared by the team (confirmed 2026-12-07); matches the CMS.
    status: 'live',
    clearance_confirmed: true,
    demo_url: 'https://democentral.ai/demo/cash-flow-ai-agents',
  }),
  demo({
    slug: 'fin-research-ai-agents',
    name: 'Fin Research AI Agents',
    tagline: 'AI agents that research companies and markets, then summarise the findings.',
    technologies: ['Agentic AI', 'LLM', 'RAG'],
    industries: ['Financial Services'],
  }),
  demo({
    slug: 'support-genie-ai',
    name: 'Support Genie AI',
    tagline: 'Answers customer support questions from your knowledge base.',
    technologies: ['Generative AI', 'LLM'],
    industries: ['Cross-industry'],
  }),
  demo({
    slug: 'agri-know-ai-assistant',
    name: 'Agri Know AI Assistant',
    tagline: 'Answers farming questions from trusted agriculture knowledge.',
    technologies: ['LLM', 'RAG'],
    industries: ['Agriculture'],
  }),
  demo({
    slug: 'smart-agro-advisor',
    name: 'Smart Agro Advisor',
    tagline: 'Recommends crops and farming actions from field and weather data.',
    technologies: ['AI/ML'],
    industries: ['Agriculture'],
  }),
  demo({
    slug: 'veg-intel-ai',
    name: 'Veg Intel AI',
    tagline: 'Monitors crop and vegetation health from satellite images.',
    technologies: ['Computer Vision', 'AI/ML'],
    industries: ['Agriculture'],
  }),
  demo({
    slug: 'shield-sms-ai',
    name: 'Shield SMS AI',
    tagline: 'Detects spam and fraud text messages before they reach customers.',
    technologies: ['AI/ML'],
    industries: ['Telecom'],
  }),
  demo({
    slug: 'care-roster-ai',
    name: 'Care Roster AI',
    tagline: 'Builds fair nurse and staff schedules in minutes.',
    technologies: ['AI/ML'],
    industries: ['Healthcare'],
  }),
  demo({
    slug: 'health-intel-ai',
    name: 'Health Intel AI',
    tagline: 'Turns health records and reports into clear, usable insights.',
    technologies: ['Generative AI', 'LLM', 'AI/ML'],
    industries: ['Healthcare'],
    featured: true,
    // Live: cleared by the team (confirmed 2026-12-07); matches the CMS.
    status: 'live',
    clearance_confirmed: true,
    demo_url: 'https://democentral.ai/demo/health-intel-ai',
  }),
]
