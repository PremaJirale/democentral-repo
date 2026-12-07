// Turns one entry of src/data/demoDetails.ts into the detail fields of a CMS demo
// (see src/collections/demoDetailFields.ts). Used by the import and seed scripts.
// Only the names differ: howItWorks → steps, value → businessValue.

import type { DemoDetail } from '../../data/demoDetails'
import type { Demo as CmsDemo } from '../../payload-types'

export type CmsDetailFields = Pick<
  CmsDemo,
  | 'contentStatus'
  | 'heroIcon'
  | 'overview'
  | 'product'
  | 'problems'
  | 'solutions'
  | 'steps'
  | 'agentsIntro'
  | 'agents'
  | 'features'
  | 'businessValue'
  | 'useCases'
  | 'techStack'
  | 'videoLength'
>

export function detailToCms(d: DemoDetail): CmsDetailFields {
  return {
    contentStatus: d.contentStatus,
    heroIcon: d.heroIcon,
    overview: d.overview,
    product: { badge: d.product.badge, title: d.product.title, text: d.product.text, stats: [...d.product.stats] },
    problems: [...d.problems],
    solutions: [...d.solutions],
    steps: [...d.howItWorks],
    agentsIntro: d.agentsIntro ?? null,
    agents: d.agents ? [...d.agents] : [],
    features: [...d.features],
    businessValue: [...d.value],
    useCases: [...d.useCases],
    techStack: [...d.techStack],
    videoLength: d.videoLength,
  }
}
