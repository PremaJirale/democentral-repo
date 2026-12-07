// Shown at /demos/<slug> for a demo that is in the catalog but has no detail content yet
// (no entry in src/data/demoDetails.ts). Same green header and footer as the full detail page.

import React from 'react'

import type { Demo } from '@/types/demo'

import { BackToSolutions, DetailFooter, DetailNav } from './DetailChrome'
import { DetailShell } from './DetailShell'

export function DetailsComingSoon({ demo }: { demo: Demo }) {
  return (
    <DetailShell demoName={demo.name} className="dp dp-soonpage">
      <header className="dp-hero">
        <div className="dp-ring" />
        <div className="dp-wrap">
          <DetailNav />
          <BackToSolutions />
          <div className="dp-soonbox">
            <div className="dp-status">
              <i />
              <span>Details coming soon</span>
            </div>
            <h1>{demo.name}</h1>
            <p className="dp-lead">{demo.tagline}</p>
          </div>
        </div>
      </header>
      <DetailFooter />
    </DetailShell>
  )
}
