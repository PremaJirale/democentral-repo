// One-time import: copies the 18 demos from src/data/demos.ts into the CMS "Demos" collection.
//
// Run it once (with the database running):   pnpm payload run src/scripts/import-demos.ts
//
// - Safe to run again: a demo whose slug is already in the CMS is skipped, never overwritten.
// - Demos are PUBLISHED, except a 'live' demo without "clearance confirmed":
//   the CMS does not allow publishing that, so it is saved as a DRAFT. Someone on the team
//   must tick "clearance confirmed" and press Publish in /admin before it shows on the site.

import { getPayload } from 'payload'

import config from '../payload.config'
import { demos } from '../data/demos'

const payload = await getPayload({ config })

let published = 0
let drafts = 0
let skipped = 0

for (const demo of demos) {
  const existing = await payload.find({
    collection: 'demos',
    where: { slug: { equals: demo.slug } },
    draft: true, // also find drafts, so we never create a second copy
    limit: 1,
    depth: 0,
  })
  if (existing.docs.length > 0) {
    console.log(`skip     ${demo.slug} (already in the CMS)`)
    skipped++
    continue
  }

  const needsClearance = demo.status === 'live' && !demo.clearance_confirmed

  await payload.create({
    collection: 'demos',
    data: { ...demo, _status: needsClearance ? 'draft' : 'published' },
    draft: needsClearance,
  })

  if (needsClearance) {
    console.log(`DRAFT    ${demo.slug} (live: tick "clearance confirmed" and Publish in /admin)`)
    drafts++
  } else {
    console.log(`publish  ${demo.slug}`)
    published++
  }
}

console.log(`\nDone: ${published} published, ${drafts} draft(s), ${skipped} skipped.`)
process.exit(0)
