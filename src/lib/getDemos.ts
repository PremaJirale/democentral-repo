// Server-only: loads the catalog demos from the CMS (Payload "Demos" collection)
// and turns each one into the website's types:
// - `Demo` (src/types/demo.ts): name, tags, status… used by the homepage and the detail page.
// - `DemoDetail` (src/data/demoDetails.ts): the detail page content (the detail tabs in /admin).

import { cache } from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'

import type { DemoDetail } from '@/data/demoDetails'
import type { Demo as CmsDemo } from '@/payload-types'
import type { Demo } from '@/types/demo'

// The fields the homepage needs (not the detail page content, which it never shows).
const CATALOG_FIELDS = {
  slug: true,
  name: true,
  tagline: true,
  technologies: true,
  industries: true,
  status: true,
  featured: true,
  clearance_confirmed: true,
  demo_url: true,
  video_url: true,
  brochure_url: true,
  redirect_from: true,
  lead_capture: true,
  noindex: true,
} as const

type CatalogFields = Pick<CmsDemo, keyof typeof CATALOG_FIELDS>

export async function getDemos(): Promise<Demo[]> {
  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'demos',
    // Act as a visitor who is NOT logged in: the collection's access rule then returns
    // PUBLISHED demos only. Drafts never reach the public site.
    overrideAccess: false,
    where: { status: { not_equals: 'retired' } },
    select: CATALOG_FIELDS,
    pagination: false,
    depth: 0,
    sort: 'createdAt', // same order as they were added
  })

  return docs.map(toDemo)
}

/**
 * One demo for its detail page: the demo, and its detail content (null when the detail tabs are
 * still empty). Published, non-retired demos only. `cache` makes the page and its tab title share
 * one database read per visit.
 */
export const getDemoWithDetail = cache(
  async (slug: string): Promise<{ demo: Demo; detail: DemoDetail | null } | null> => {
    const payload = await getPayload({ config })

    const { docs } = await payload.find({
      collection: 'demos',
      overrideAccess: false, // published only (see getDemos)
      where: { and: [{ slug: { equals: slug } }, { status: { not_equals: 'retired' } }] },
      limit: 1,
      pagination: false,
      depth: 0,
    })
    const doc = docs[0]
    if (!doc) return null
    return { demo: toDemo(doc), detail: toDetail(doc) }
  },
)

/** The CMS gives `null` for empty fields; the website expects empty lists or no value. */
function toDemo(doc: CatalogFields): Demo {
  return {
    slug: doc.slug,
    name: doc.name,
    tagline: doc.tagline,
    technologies: doc.technologies ?? [],
    industries: doc.industries ?? [],
    status: doc.status,
    featured: doc.featured ?? false,
    clearance_confirmed: doc.clearance_confirmed ?? false,
    demo_url: doc.demo_url ?? undefined,
    video_url: doc.video_url ?? undefined,
    brochure_url: doc.brochure_url ?? undefined,
    redirect_from: doc.redirect_from ?? undefined,
    lead_capture: doc.lead_capture,
    noindex: doc.noindex ?? false,
  }
}

/**
 * The detail tabs of a CMS demo → the page's `DemoDetail`. Null when no detail content is filled in.
 * The item counts (4 problems, 6 features, …) are checked by the CMS when a demo is published
 * (src/collections/demoDetailFields.ts), so the lists can be used as the fixed-size lists of the template.
 * Only the names differ from the CMS: steps → howItWorks, businessValue → value.
 */
function toDetail(doc: CmsDemo): DemoDetail | null {
  if (!doc.overview?.trim()) return null
  const agents = doc.agents ?? []
  return {
    contentStatus: doc.contentStatus, // never shown on the page
    heroIcon: doc.heroIcon,
    overview: doc.overview,
    product: {
      badge: doc.product.badge,
      title: doc.product.title,
      text: doc.product.text,
      stats: doc.product.stats as DemoDetail['product']['stats'],
    },
    problems: doc.problems as DemoDetail['problems'],
    solutions: doc.solutions as DemoDetail['solutions'],
    howItWorks: doc.steps as DemoDetail['howItWorks'],
    agentsIntro: doc.agentsIntro ?? undefined,
    agents: agents.length > 0 ? (agents as NonNullable<DemoDetail['agents']>) : undefined,
    features: doc.features as DemoDetail['features'],
    value: doc.businessValue as DemoDetail['value'],
    videoLength: doc.videoLength,
    useCases: doc.useCases as DemoDetail['useCases'],
    techStack: doc.techStack as DemoDetail['techStack'],
  }
}
