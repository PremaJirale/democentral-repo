// One-time import: copies the detail page content of all demos from src/data/demoDetails.ts
// into the CMS (the detail tabs of the "Demos" collection), matched by slug.
//
// Run it (with the database running):   pnpm payload run src/scripts/import-demo-details.ts
// Back up the database first (see README).
//
// - Safe to run again: a demo that already has detail content in the CMS (its Overview is filled in)
//   is skipped, so edits made in /admin are never overwritten.
// - A published demo stays published: the CMS runs all its checks (counts, text lengths) on the way in.
//   A demo that is only a draft in the CMS gets the content as a draft.
// - Content status comes from the file: 'approved-pending' for the real demos, 'draft' for the drafts.
// - After each import, the content is read back from the CMS and compared with the file.

import { getPayload } from 'payload'

import config from '../payload.config'
import { DEMO_DETAILS } from '../data/demoDetails'
import { detailToCms } from './lib/detailToCms'

const payload = await getPayload({ config })

/** Removes Payload's row ids and empty values, so CMS data can be compared with the file. */
function clean(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(clean)
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(value)) if (k !== 'id' && v !== null && v !== undefined) out[k] = clean(v)
    return out
  }
  return value
}

const done = { imported: 0, skipped: 0, missing: 0, mismatch: 0 }

for (const [slug, detail] of Object.entries(DEMO_DETAILS)) {
  const found = await payload.find({
    collection: 'demos',
    where: { slug: { equals: slug } },
    draft: true, // also find demos that are only drafts
    limit: 1,
    depth: 0,
  })
  const doc = found.docs[0]
  if (!doc) {
    console.log(`MISSING  ${slug} (no demo with this slug in the CMS: run pnpm seed:demos first)`)
    done.missing++
    continue
  }
  if (doc.overview?.trim()) {
    console.log(`skip     ${slug} (already has detail content in the CMS)`)
    done.skipped++
    continue
  }

  const data = detailToCms(detail)
  const asDraft = doc._status !== 'published'
  await payload.update({ collection: 'demos', id: doc.id, data, draft: asDraft })

  // Read it back (the published version, or the draft) and compare with the file.
  const saved = await payload.findByID({ collection: 'demos', id: doc.id, draft: asDraft, depth: 0 })
  const keys = Object.keys(data) as (keyof typeof data)[]
  const same = keys.every((k) => JSON.stringify(clean(saved[k])) === JSON.stringify(clean(data[k])))
  if (!same) done.mismatch++
  console.log(`${same ? 'import  ' : 'MISMATCH'} ${slug} (${data.contentStatus}${asDraft ? ', as draft' : ''})`)
  done.imported++
}

console.log(
  `\nDone: ${done.imported} imported, ${done.skipped} skipped, ${done.missing} missing, ${done.mismatch} mismatch(es).`,
)
process.exit(done.missing || done.mismatch ? 1 : 0)
