// The demo detail page: /demos/<slug>
// The demo itself (name, tags, status) comes from the CMS; the long texts from src/data/demoDetails.ts.

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { DemoDetailPage } from '@/components/democentral/detail/DemoDetailPage'
import { DetailsComingSoon } from '@/components/democentral/detail/DetailsComingSoon'
import { DEMO_DETAILS } from '@/data/demoDetails'
import { getDemos } from '@/lib/getDemos'

import './detail.css'

// Read the CMS on every visit (same as the homepage), so changes in /admin show on the next load.
export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

async function findDemo(slug: string) {
  const demos = await getDemos() // published, non-retired demos only
  return demos.find((d) => d.slug === slug)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const demo = await findDemo(slug)
  return { title: demo ? `${demo.name} | DemoCentral.ai by ThirdEye Data` : 'Page not found | DemoCentral.ai by ThirdEye Data' }
}

export default async function DemoPage({ params }: Props) {
  const { slug } = await params
  const demo = await findDemo(slug)
  const detail = DEMO_DETAILS[slug]

  // Not a (published, non-retired) demo in the CMS → 404 page (not-found.tsx, status 404).
  if (!demo) notFound()

  // In the catalog, but no detail content written yet → simple "Details coming soon" page.
  if (!detail) return <DetailsComingSoon demo={demo} />

  return <DemoDetailPage demo={demo} detail={detail} />
}
