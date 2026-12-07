'use client'

// The interactive part of the /demos/<slug> pages (everything else there is plain server HTML):
// - Any button with data-soon="demo" | "brochure" | "video" | "booking" opens the "coming soon" popup
//   (texts copied from the design). The popup closes with "Got it", ✕, Esc, or a click outside it.
// - The button with data-theme-toggle switches dark mode, saved the same way as on the landing page.
//
// It listens to clicks on its own wrapper <div> (one listener for the whole page), like the design's script.

import React, { useCallback, useEffect, useRef, useState } from 'react'

export type SoonKind = 'demo' | 'brochure' | 'video' | 'booking'

// [title, text], copied from the design's MSG list ('Book a demo' is called 'booking' here).
const MESSAGES: Record<SoonKind, [string, string]> = {
  demo: ['Demo coming soon', 'This demo is being rebuilt. It will be available here soon.'],
  brochure: ['Brochure coming soon', 'The brochure for this solution will be available to download soon.'],
  video: ['Walkthrough coming soon', 'The walkthrough video will be available here soon.'],
  booking: [
    'Booking coming soon',
    'Online booking will open soon. Please contact your ThirdEye Data representative in the meantime.',
  ],
}

const THEME_KEY = 'dc-theme' // same key as the landing page

function toggleDark() {
  const next = !document.documentElement.classList.contains('dark')
  document.documentElement.classList.toggle('dark', next)
  try {
    localStorage.setItem(THEME_KEY, next ? 'dark' : 'light')
  } catch {
    // Storage can be blocked (e.g. private mode); dark mode still works for this visit.
  }
}

/** demoName: shown in the popup. Leave out on pages without a demo (e.g. the 404 page). */
type Props = { demoName?: string; className?: string; children: React.ReactNode }

export function DetailShell({ demoName, className = 'dp', children }: Props) {
  const [kind, setKind] = useState<SoonKind | null>(null)
  const openerRef = useRef<HTMLElement | null>(null) // the button that opened the popup
  const gotItRef = useRef<HTMLButtonElement>(null)

  function handleClick(e: React.MouseEvent<HTMLDivElement>) {
    const target = e.target as HTMLElement
    const soonButton = target.closest<HTMLElement>('[data-soon]')
    if (soonButton) {
      const value = soonButton.dataset.soon as SoonKind
      openerRef.current = soonButton
      setKind(value in MESSAGES ? value : 'demo')
      return
    }
    if (target.closest('[data-theme-toggle]')) toggleDark()
  }

  // The layout's early script normally applies a saved dark mode before the page shows. On the 404 page,
  // Next.js draws the page in the browser and that script does not run, so apply the saved choice here too.
  // (Only ever adds "dark"; on other pages it is already set, so nothing changes.)
  useEffect(() => {
    try {
      if (localStorage.getItem(THEME_KEY) === 'dark') document.documentElement.classList.add('dark')
    } catch {
      // Storage blocked: stay light.
    }
  }, [])

  const close = useCallback(() => {
    setKind(null)
    openerRef.current?.focus() // put the keyboard focus back where it was
  }, [])

  // While the popup is open: focus "Got it", and close on Esc.
  useEffect(() => {
    if (!kind) return
    gotItRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [kind, close])

  const [title, text] = kind ? MESSAGES[kind] : ['', '']

  return (
    <div className={className} onClick={handleClick}>
      {children}

      {kind && (
        <div
          className="dp-overlay"
          // A click on the dark background (not on the box itself) closes the popup.
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close()
          }}
        >
          <div className="dp-modal" role="dialog" aria-modal="true" aria-labelledby="dp-mtitle">
            <button type="button" className="dp-x" aria-label="Close" onClick={close}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
            <div className="dp-badge">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </div>
            <h3 id="dp-mtitle">{title}</h3>
            <p>{text}</p>
            {demoName && <span className="dp-dname">{demoName}</span>}
            <div className="dp-btns">
              <button type="button" className="dp-btn dp-btn-g" ref={gotItRef} onClick={close}>
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
