// Design-only details for demos: icon, colours and the card picture.
// These are NOT data. They live here so src/data/demos.ts stays exactly like the CMS fields.
//
// Like DemoCentral_18_demos.html:
// - colours come from the demo's FIRST technology (TECH_STYLE below)
// - the picture comes from CARD_ART (by slug); a demo without one just shows the coloured background
// - the small icon (used in the login popup's demo chip) comes from ICON_BY_SLUG;
//   any other demo gets the document icon

import type React from 'react'

import type { Demo, Technology } from '@/types/demo'

import { CARD_ART } from './cardArt'
import { BotIcon, DocumentIcon, EyeIcon, type IconProps, ScanIcon } from './icons'

export type DemoVisual = {
  Icon: (p: IconProps) => React.ReactElement
  iconBg: string
  artBg: string
  /** SVG text of the card picture, if this demo has one. */
  art?: string
}

/** Colours per technology, from TECH_STYLE in DemoCentral_18_demos.html (brand palette only).
 *  text/tag: tag colours · art: card picture background · icon: small icon background. */
export const TECH_STYLE: Record<Technology, { text: string; tag: string; art: string; icon: string }> = {
  'Computer Vision': { text: '#1f5fbf', tag: '#e3ecf8', art: '#e5edf7', icon: '#1f5fbf' },
  'AI/ML': { text: '#b8561a', tag: '#fde9de', art: '#fcebe2', icon: '#ea7a2c' },
  'Generative AI': { text: '#d63c31', tag: '#fbe3e1', art: '#fae4e4', icon: '#d63c31' },
  LLM: { text: '#3f7a1f', tag: '#e6f0dc', art: '#eff2ea', icon: '#3f7a1f' },
  RAG: { text: '#14180f', tag: '#e6e8e3', art: '#eceee9', icon: '#14180f' },
  'Agentic AI': { text: '#7a5b00', tag: '#fdf1c8', art: '#fdf5dc', icon: '#f2b705' },
}

/** Style for one small technology tag on a card. */
export const TECH_TAG_STYLE = (tech: Technology) => ({
  background: TECH_STYLE[tech].tag,
  color: TECH_STYLE[tech].text,
})

/** Small icons from the HTML (only these demos have their own). */
const ICON_BY_SLUG: Record<string, DemoVisual['Icon']> = {
  'vision-count-ai': EyeIcon,
  'vision-inspect-ai': ScanIcon,
  'intelligent-document-automation': DocumentIcon,
  'cash-flow-ai-agents': BotIcon,
}

export function getDemoVisual(demo: Demo): DemoVisual {
  const style = TECH_STYLE[demo.technologies[0] ?? 'Computer Vision']
  return {
    Icon: ICON_BY_SLUG[demo.slug] ?? DocumentIcon,
    iconBg: style.icon,
    artBg: style.art,
    art: CARD_ART[demo.slug],
  }
}
