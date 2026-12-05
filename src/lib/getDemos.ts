// Server-only: loads the catalog demos from the CMS (Payload "Demos" collection)
// and turns each one into the website's `Demo` type (src/types/demo.ts).

import { getPayload } from 'payload'
import config from '@payload-config'

import type { Demo as CmsDemo } from '@/payload-types'
import type { Demo } from '@/types/demo'

export async function getDemos(): Promise<Demo[]> {
  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'demos',
    // Act as a visitor who is NOT logged in: the collection's access rule then returns
    // PUBLISHED demos only. Drafts never reach the public site.
    overrideAccess: false,
    where: { status: { not_equals: 'retired' } },
    pagination: false,
    depth: 0,
    sort: 'createdAt', // same order as they were added
  })

  return docs.map(toDemo)
}

/** The CMS gives `null` for empty fields; the website expects empty lists or no value. */
function toDemo(doc: CmsDemo): Demo {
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
