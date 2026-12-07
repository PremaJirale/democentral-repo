// The "Demos" collection: one entry per AI demo in the DemoCentral catalog.
// Its fields match src/types/demo.ts, and the dropdown lists are imported from there,
// so the website and the CMS share one list of technologies, industries, etc.

import type { CollectionConfig } from 'payload'
import { select } from 'payload/shared'

import { authenticated } from '../access/authenticated'
import { authenticatedOrPublished } from '../access/authenticatedOrPublished'
import { contentStatusField, demoDetailTabs } from './demoDetailFields'
import {
  DEMO_STATUSES,
  INDUSTRIES,
  LEAD_CAPTURE_OPTIONS,
  MAX_TECHNOLOGIES,
  TECHNOLOGIES,
} from '../types/demo'

export const Demos: CollectionConfig = {
  slug: 'demos',

  // Who can do what:
  // - read: anyone can read PUBLISHED demos; logged-in users can also read drafts
  // - create / update / delete: logged-in users only
  access: {
    read: authenticatedOrPublished,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },

  admin: {
    useAsTitle: 'name', // the demo's name is its title in /admin
    defaultColumns: ['slug', 'name', 'status', 'featured'], // columns in the list view
  },

  // Drafts: editors can save unfinished work, and only "Publish" makes it public.
  // (Payload adds its own hidden `_status` field: 'draft' or 'published'.)
  // Drafts are saved WITHOUT checks; all checks below run when you publish.
  versions: {
    drafts: true,
  },

  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          // The demo's own fields (unchanged). An unnamed tab does not change how they are stored.
          label: 'Demo',
          fields: [
            {
              name: 'slug',
              type: 'text',
              required: true,
              unique: true,
              index: true,
              admin: { description: 'Used in the web address, e.g. vision-count-ai' },
            },
            { name: 'name', type: 'text', required: true },
            { name: 'tagline', type: 'text', required: true },
            {
              name: 'technologies',
              type: 'select',
              hasMany: true,
              options: [...TECHNOLOGIES],
              // Select fields have no "max" setting, so we check it ourselves,
              // then let Payload run its normal select check (valid options, etc.).
              validate: (value, args) => {
                if (Array.isArray(value) && value.length > MAX_TECHNOLOGIES) {
                  return `Pick at most ${MAX_TECHNOLOGIES} technologies.`
                }
                return select(value, args)
              },
            },
            {
              name: 'industries',
              type: 'select',
              hasMany: true,
              options: [...INDUSTRIES],
            },
            {
              // Our own catalog status. Not the same as Payload's draft/published `_status`.
              name: 'status',
              type: 'select',
              hasMany: false, // one value only (needed so TypeScript understands the check below)
              // Database name for this list of values. Without it, Postgres would call it
              // "enum_demos_status", the SAME name Payload uses for its own draft/published `_status`,
              // and the two would clash. Gives "enum_demos_catalog_status" (and a matching one for drafts).
              enumName: ({ tableName }) => `enum_${tableName}_catalog_status`,
              options: [...DEMO_STATUSES],
              defaultValue: 'coming_soon',
              required: true,
              // Rule: a demo cannot be published as 'live' until clearance is confirmed.
              validate: (value, args) => {
                const clearance = (
                  args.siblingData as { clearance_confirmed?: boolean } | undefined
                )?.clearance_confirmed
                if (value === 'live' && !clearance) {
                  return 'A demo can only be \'live\' when "clearance confirmed" is ticked.'
                }
                return select(value, args)
              },
            },
            { name: 'featured', type: 'checkbox', defaultValue: false },
            { name: 'clearance_confirmed', type: 'checkbox', defaultValue: false },
            { name: 'noindex', type: 'checkbox', defaultValue: false },
            { name: 'demo_url', type: 'text' },
            { name: 'video_url', type: 'text' },
            { name: 'brochure_url', type: 'text' },
            { name: 'redirect_from', type: 'text' },
            {
              name: 'lead_capture',
              type: 'select',
              options: [...LEAD_CAPTURE_OPTIONS],
              defaultValue: 'required',
              required: true,
            },
          ],
        },
        // The detail page content (src/collections/demoDetailFields.ts).
        ...demoDetailTabs,
      ],
    },
    contentStatusField,
  ],
}
