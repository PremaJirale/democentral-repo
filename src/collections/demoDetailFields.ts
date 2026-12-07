// The detail page fields of the Demos collection (everything shown on /demos/<slug> below the name).
// Grouped in admin tabs so the form stays tidy. The counts and text-length rules are the SAME as the
// fixed page template, so the CMS cannot publish content that would break the layout.
//
// Remember: drafts are saved WITHOUT checks. All the checks below run when you click Publish.

import type { Field, Tab, TextFieldSingleValidation, TextareaFieldValidation } from 'payload'
import { array, text, textarea } from 'payload/shared'

import { DETAIL_ICON_NAMES } from '../components/democentral/detail/detailIconPaths'

// ---------- Text-length checks ----------

const countWords = (value: string) => value.trim().split(/\s+/).filter(Boolean).length
// A sentence ends with . ! or ? followed by a space and a capital letter or digit ("v6.0" does not count).
const countSentences = (value: string) =>
  value
    .trim()
    .split(/(?<=[.!?])\s+(?=[A-Z0-9])/)
    .filter(Boolean).length

const ICON_OPTIONS = DETAIL_ICON_NAMES.map((name) => ({ label: name, value: name }))

/** Card titles: at most 5 words. */
const titleCheck: TextFieldSingleValidation = (value, args) => {
  if (typeof value === 'string' && countWords(value) > 5) {
    return `Keep the title to 5 words or fewer (now ${countWords(value)}).`
  }
  return text(value, args)
}

/** Card text: one sentence, at most 20 words. */
const cardTextCheck: TextareaFieldValidation = (value, args) => {
  if (typeof value === 'string' && value.trim()) {
    const words = countWords(value)
    const sentences = countSentences(value)
    if (sentences > 1) return `Use one sentence only (now ${sentences}).`
    if (words > 20) return `Keep it to 20 words or fewer (now ${words}).`
  }
  return textarea(value, args)
}

/** Overview: 2 to 3 short sentences, at most 60 words. */
const overviewCheck: TextareaFieldValidation = (value, args) => {
  if (typeof value === 'string' && value.trim()) {
    const words = countWords(value)
    const sentences = countSentences(value)
    if (sentences < 2 || sentences > 3) return `Use 2 to 3 short sentences (now ${sentences}).`
    if (words > 60) return `Keep the overview to 60 words or fewer (now ${words}).`
  }
  return textarea(value, args)
}

/** Product text: at most 35 words. */
const productTextCheck: TextareaFieldValidation = (value, args) => {
  if (typeof value === 'string' && countWords(value) > 35) {
    return `Keep the product text to 35 words or fewer (now ${countWords(value)}).`
  }
  return textarea(value, args)
}

// ---------- Reusable pieces ----------

/** An array that must have exactly `count` rows. */
const exactRows = (count: number) => ({ minRows: count, maxRows: count, required: true })

/** Title + text card (problems, solutions, steps, use cases). */
const cardFields = (): Field[] => [
  { name: 'title', type: 'text', required: true, validate: titleCheck },
  { name: 'text', type: 'textarea', required: true, validate: cardTextCheck },
]

// ---------- The tabs ----------

const tabs: Tab[] = [
  {
    label: 'Overview',
    fields: [
      {
        name: 'heroIcon',
        label: 'Hero icon',
        type: 'select',
        options: ICON_OPTIONS,
        defaultValue: 'doc',
        required: true,
        admin: { description: 'The icon next to the demo name at the top of the page.' },
      },
      {
        name: 'overview',
        type: 'textarea',
        required: true,
        validate: overviewCheck,
        admin: {
          description: 'The summary under the demo name. 2 to 3 short sentences, max 60 words.',
        },
      },
    ],
  },
  {
    // A named tab: its fields are saved together as "product" (product.badge, product.title, ...).
    name: 'product',
    label: 'Product',
    fields: [
      {
        name: 'badge',
        type: 'text',
        required: true,
        admin: { description: 'The small green label.' },
      },
      { name: 'title', type: 'text', required: true },
      {
        name: 'text',
        type: 'textarea',
        required: true,
        validate: productTextCheck,
        admin: { description: 'Max 35 words.' },
      },
      {
        name: 'stats',
        label: 'Stat tiles',
        type: 'array',
        ...exactRows(4),
        admin: { description: 'Exactly 4 tiles (shown 2 + 2), e.g. "95%+" / "Accuracy".' },
        fields: [
          { name: 'value', type: 'text', required: true },
          { name: 'label', type: 'text', required: true },
        ],
      },
    ],
  },
  {
    label: 'Problems & Solutions',
    fields: [
      {
        name: 'problems',
        label: 'The problem',
        type: 'array',
        ...exactRows(4),
        admin: { description: 'Exactly 4. Title max 5 words; text one sentence, max 20 words.' },
        fields: cardFields(),
      },
      {
        name: 'solutions',
        label: 'Solutions offered',
        type: 'array',
        ...exactRows(4),
        admin: { description: 'Exactly 4. Title max 5 words; text one sentence, max 20 words.' },
        fields: cardFields(),
      },
    ],
  },
  {
    label: 'How it works',
    fields: [
      {
        name: 'steps',
        label: 'Steps',
        type: 'array',
        ...exactRows(4),
        admin: {
          description:
            'Exactly 4 numbered steps. Title max 5 words; text one sentence, max 20 words.',
        },
        fields: cardFields(),
      },
      {
        name: 'agentsIntro',
        label: 'Agents intro line',
        type: 'text',
        admin: {
          description: 'Optional short line under the Agents heading.',
          condition: (data) => isAgentic(data),
        },
      },
      {
        name: 'agents',
        type: 'array',
        // 0 or exactly 4. (minRows/maxRows cannot say "0 or 4", so this is checked here.)
        validate: (value, args) => {
          const rows = Array.isArray(value) ? value.length : Number(value) || 0
          if (rows !== 0 && rows !== 4) return `Add exactly 4 agents, or none (now ${rows}).`
          return array(value, args)
        },
        admin: {
          description: 'Only for demos tagged "Agentic AI": exactly 4 agents, or none.',
          condition: (data) => isAgentic(data),
        },
        fields: [
          { name: 'name', type: 'text', required: true, validate: titleCheck },
          { name: 'role', type: 'text', required: true },
          { name: 'text', type: 'textarea', required: true, validate: cardTextCheck },
        ],
      },
    ],
  },
  {
    label: 'Features & Value',
    fields: [
      {
        name: 'features',
        label: 'Key features',
        type: 'array',
        ...exactRows(6),
        admin: { description: 'Exactly 6. Title max 5 words; text one sentence, max 20 words.' },
        fields: [
          { name: 'icon', type: 'select', options: ICON_OPTIONS, required: true },
          ...cardFields(),
        ],
      },
      {
        name: 'businessValue',
        label: 'Business value',
        type: 'array',
        ...exactRows(4),
        admin: {
          description: 'Exactly 4, e.g. metric "70%", title "Time saved", one sentence of text.',
        },
        fields: [{ name: 'metric', type: 'text', required: true }, ...cardFields()],
      },
    ],
  },
  {
    label: 'Fit & Tech',
    fields: [
      {
        name: 'useCases',
        label: 'Use cases',
        type: 'array',
        ...exactRows(4),
        admin: {
          description: 'Exactly 4. The industry tags above them come from the Industries field.',
        },
        fields: cardFields(),
      },
      {
        name: 'techStack',
        label: 'Tech stack',
        type: 'array',
        ...exactRows(6),
        admin: { description: 'Exactly 6, e.g. name "ChromaDB", role "Vector database".' },
        fields: [
          { name: 'name', type: 'text', required: true },
          { name: 'role', type: 'text', required: true },
        ],
      },
      {
        name: 'videoLength',
        label: 'Video line',
        type: 'text',
        required: true,
        defaultValue: 'Walkthrough video',
        admin: {
          description:
            'The small line in the "Demo walkthrough" box, e.g. "4 min 37 s walkthrough". The heading itself is the same on every page.',
        },
      },
    ],
  },
]

/** True when the demo is tagged "Agentic AI" (the agents fields only show for those demos). */
function isAgentic(data: unknown): boolean {
  const technologies = (data as { technologies?: unknown } | undefined)?.technologies
  return Array.isArray(technologies) && technologies.includes('Agentic AI')
}

/** The detail page tabs. Demos.ts puts them after its own "Demo" tab. */
export const demoDetailTabs: Tab[] = tabs

/** Content status: for the team only (admin sidebar), never shown on the website. */
export const contentStatusField: Field = {
  name: 'contentStatus',
  label: 'Content status',
  type: 'select',
  options: [
    { label: 'Draft (needs real content and marketing approval)', value: 'draft' },
    { label: 'Approved pending (real content, numbers need approval)', value: 'approved-pending' },
    { label: 'Approved', value: 'approved' },
  ],
  defaultValue: 'draft',
  required: true,
  admin: { position: 'sidebar', description: 'For the team only. Never shown on the website.' },
}
