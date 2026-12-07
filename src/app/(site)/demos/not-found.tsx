// Shown (with HTTP status 404) when page.tsx calls notFound(): the slug is not a published demo.

import { DemoNotFound } from '@/components/democentral/detail/DemoNotFound'

import './[slug]/detail.css'

export default function NotFound() {
  return <DemoNotFound />
}
