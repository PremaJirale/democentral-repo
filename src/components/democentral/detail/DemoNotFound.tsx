// The 404 page for /demos/<slug> when the slug is not a published demo
// (unknown, misspelled, retired or still a draft). Same green header and footer as the detail pages.
// TODO: the wording is a placeholder (not in the design); confirm with marketing.

import Link from 'next/link'
import React from 'react'

import { BackToSolutions, DetailFooter, DetailNav } from './DetailChrome'
import { DetailShell } from './DetailShell'

export function DemoNotFound() {
  return (
    <DetailShell className="dp dp-soonpage">
      <header className="dp-hero">
        <div className="dp-ring" />
        <div className="dp-wrap">
          <DetailNav />
          <BackToSolutions />
          <div className="dp-soonbox">
            <div className="dp-status">
              <i />
              <span>404</span>
            </div>
            <h1>Page not found</h1>
            <p className="dp-lead">We could not find this demo. It may have moved, or the address may be wrong.</p>
            <Link className="dp-btn dp-btn-y dp-notfound-btn" href="/#catalog">
              Browse all solutions
            </Link>
          </div>
        </div>
      </header>
      <DetailFooter />
    </DetailShell>
  )
}
