import { LandingPage } from '@/components/democentral/LandingPage'
import { getDemos } from '@/lib/getDemos'

// Read the CMS on every visit, so a demo published in /admin shows up on the next page load.
export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const demos = await getDemos()
  return <LandingPage demos={demos} />
}
