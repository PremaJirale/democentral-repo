// Seed: loads the 18 demos into the CMS "Demos" collection, with their detail page content.
//   - the demo itself (name, tags, status…) comes from src/data/demos.ts
//   - the detail content (the detail tabs in /admin) comes from src/data/demoDetails.ts
//
// Run it (with the database running):   pnpm seed:demos
//
// - Safe to run again. A demo whose slug is already in the CMS is never overwritten:
//   - its detail tabs still empty (an older seed) → only the detail content is added;
//   - its detail tabs already filled in → skipped, so edits made in /admin are kept.
// - Demos are PUBLISHED, except a 'live' demo without "clearance confirmed", or a demo with no
//   detail content in the file: the CMS does not allow publishing those, so they are saved as a DRAFT.
//   Someone on the team finishes them in /admin and presses Publish.

import { getPayload } from 'payload'

import config from '../payload.config'
import { demos } from '../data/demos'
import { DEMO_DETAILS } from '../data/demoDetails'
import { detailToCms } from './lib/detailToCms'

const payload = await getPayload({ config })

const done = { published: 0, drafts: 0, detailsAdded: 0, skipped: 0 }

for (const demo of demos) {
  const detail = DEMO_DETAILS[demo.slug]
  const detailFields = detail ? detailToCms(detail) : null

  const existing = await payload.find({
    collection: 'demos',
    where: { slug: { equals: demo.slug } },
    draft: true, // also find drafts, so we never create a second copy
    limit: 1,
    depth: 0,
  })
  const doc = existing.docs[0]

  if (doc) {
    if (doc.overview?.trim() || !detailFields) {
      console.log(`skip     ${demo.slug} (already in the CMS)`)
      done.skipped++
      continue
    }
    // In the CMS from an older seed, without detail content: add only the detail content.
    const asDraft = doc._status !== 'published'
    await payload.update({ collection: 'demos', id: doc.id, data: detailFields, draft: asDraft })
    console.log(`details  ${demo.slug} (detail content added${asDraft ? ', as draft' : ''})`)
    done.detailsAdded++
    continue
  }

  const needsClearance = demo.status === 'live' && !demo.clearance_confirmed

  if (detailFields && !needsClearance) {
    await payload.create({
      collection: 'demos',
      data: { ...demo, ...detailFields, _status: 'published' },
    })
    console.log(`publish  ${demo.slug}`)
    done.published++
  } else {
    await payload.create({
      collection: 'demos',
      data: { ...demo, ...detailFields, _status: 'draft' },
      draft: true,
    })
    const why = needsClearance
      ? 'live: tick "clearance confirmed" and Publish in /admin'
      : 'no detail content in src/data/demoDetails.ts: fill in the detail tabs and Publish in /admin'
    console.log(`DRAFT    ${demo.slug} (${why})`)
    done.drafts++
  }
}

console.log(
  `\nDone: ${done.published} published, ${done.drafts} draft(s), ${done.detailsAdded} detail content added, ${done.skipped} skipped.`,
)
process.exit(0)
