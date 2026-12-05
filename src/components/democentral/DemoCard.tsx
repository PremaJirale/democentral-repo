// One demo card in the Solutions Catalog (the smaller card from DemoCentral_18_demos.html).
// Shows: picture, up to 3 technology tags, name, tagline, 2 industries plus "+N".
// Every card has an "Explore" button.
// - 'coming_soon' demos also show the yellow "Coming Soon" badge.
// - 'live' demos WITH a demo_url: the whole card (and its "Explore" button) opens that
//   link in a new tab.
// - All other demos: "Explore" does nothing yet (action to be decided).
// (Retired demos never reach this component; the filter removes them.)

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
          {demo.status === 'live' && demo.demo_url ? (
            // One real link. Its "stretched" class makes it cover the whole card (see site.css),
            // so clicking anywhere on the card opens it.
            <a
              className="btn stretched"
              href={demo.demo_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Explore ${demo.name} (opens in a new tab)`}
            >
              Explore
            </a>
          ) : (
            // TODO: what "Explore" opens for each demo is still to be decided. For now it does nothing.
            <button type="button" className="btn" aria-label={`Explore ${demo.name}`}>
              Explore
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
