// One demo card in the Solutions Catalog (the smaller card from DemoCentral_18_demos.html).
// Shows: picture, up to 3 technology tags, name, tagline, 2 industries plus "+N".
// Every card opens the demo's detail page (/demos/<slug>), in the same tab:
// the whole card is clickable, and its "Explore" button is that same link.
// - 'coming_soon' demos also show the yellow "Coming Soon" badge.
// - The real demo link (demo_url) of a live demo is on the detail page, not on the card.
// (Retired demos never reach this component; the filter removes them.)

import Link from 'next/link'
import React from 'react'

import type { Demo } from '@/types/demo'

import { getDemoVisual, TECH_TAG_STYLE } from './demoVisuals'

const MAX_TAGS = 3
const MAX_INDUSTRIES = 2

type Props = {
  demo: Demo
}

export function DemoCard({ demo }: Props) {
  const visual = getDemoVisual(demo)
  const shownIndustries = demo.industries.slice(0, MAX_INDUSTRIES)
  const extraIndustries = demo.industries.length - shownIndustries.length

  return (
    <article className="card">
      <div className="art" style={{ backgroundColor: visual.artBg }}>
        {demo.status === 'coming_soon' && <span className="soon">Coming Soon</span>}
        {visual.art && <div className="artimg" dangerouslySetInnerHTML={{ __html: visual.art }} />}
      </div>
      <div className="cb">
        <div className="tags">
          {demo.technologies.slice(0, MAX_TAGS).map((tech) => (
            <span key={tech} className="tag" style={TECH_TAG_STYLE(tech)}>
              {tech}
            </span>
          ))}
        </div>
        <h3>{demo.name}</h3>
        <p>{demo.tagline}</p>
        <div className="cf">
          <span className="ind">
            {shownIndustries.join(', ')}
            {extraIndustries > 0 && <span className="plus"> +{extraIndustries}</span>}
          </span>
          {/* One real link to the demo's detail page. Its "stretched" class makes it cover the
              whole card (see site.css), so clicking anywhere on the card opens it. */}
          <Link className="btn stretched" href={`/demos/${demo.slug}`} aria-label={`Explore ${demo.name}`}>
            Explore
          </Link>
        </div>
      </div>
    </article>
  )
}
