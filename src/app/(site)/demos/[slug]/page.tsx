// The demo detail page: /demos/<slug>
// Everything comes from the CMS (Payload "Demos" collection): the demo (name, tags, status) and its
// detail content (the detail tabs in /admin). Only PUBLISHED content is shown.

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { DemoDetailPage } from '@/components/democentral/detail/DemoDetailPage'
import { DetailsComingSoon } from '@/components/democentral/detail/DetailsComingSoon'
import { getDemoWithDetail } from '@/lib/getDemos'

import './detail.css'

// Read the CMS on every visit (same as the homepage), so changes in /admin show on the next load.
export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const found = await getDemoWithDetail(slug)
  return {
    title: found
      ? `${found.demo.name} | DemoCentral.ai by ThirdEye Data`
      : 'Page not found | DemoCentral.ai by ThirdEye Data',
  }
}

export default async function DemoPage({ params }: Props) {
  const { slug } = await params
  const found = await getDemoWithDetail(slug)

  // Not a (published, non-retired) demo in the CMS → 404 page (not-found.tsx, status 404).
  if (!found) notFound()

  // In the catalog, but its detail tabs are still empty → simple "Details coming soon" page.
  if (!found.detail) return <DetailsComingSoon demo={found.demo} />

  return <DemoDetailPage demo={found.demo} detail={found.detail} />
}
