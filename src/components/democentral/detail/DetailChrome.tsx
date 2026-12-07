// Parts shared by every /demos/<slug> page: the top bar (logo, moon, "Talk to ThirdEye"),
// the "All solutions" back link and the footer. Styles: src/app/(site)/demos/[slug]/detail.css.
// The moon and "Talk to ThirdEye" buttons work through DetailShell (data-theme-toggle, data-soon).

import Link from 'next/link'
import React from 'react'

export function DetailNav() {
  return (
    <div className="dp-nav">
      <Link className="dp-brand" href="/">
        <span className="dp-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/thirdeye-logo.png" alt="ThirdEye" />
        </span>
        <div>
          <b>
            DemoCentral<span>.ai</span>
          </b>
          <small>by ThirdEye Data</small>
        </div>
      </Link>
      <div className="dp-navr">
        <button type="button" className="dp-iconbtn" aria-label="Toggle dark mode" data-theme-toggle>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z" />
          </svg>
        </button>
        <button type="button" className="dp-btn dp-btn-y" style={{ padding: '12px 22px' }} data-soon="booking">
          Talk to ThirdEye
        </button>
      </div>
    </div>
  )
}

export function BackToSolutions() {
  return (
    <Link className="dp-back" href="/#catalog">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
        <path d="M19 12H5M11 6l-6 6 6 6" />
      </svg>
      All solutions
    </Link>
  )
}

export function DetailFooter() {
  return (
    <footer className="dp-footer">
      <div className="dp-wrap">
        <div className="dp-brand">
          <span className="dp-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/thirdeye-logo.png" alt="ThirdEye" />
          </span>
          <div style={{ fontSize: 15 }}>
            <b style={{ fontSize: 15 }}>DemoCentral.ai</b> by ThirdEye Data
          </div>
        </div>
        {/* TODO: real footer links (same TODO as the landing page footer). */}
        <div className="dp-links">
          <a href="#">About</a>
          <a href="#">Contact</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  )
}
