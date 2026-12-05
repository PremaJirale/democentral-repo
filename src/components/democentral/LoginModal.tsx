'use client'
// The login popup ("modal").
// - Opened from a demo card, it shows that demo's name chip.
// - Closes with the ✕ button, "Back to Solutions", the Esc key, or a click outside the box.
// - The form has real inputs but does NOT log in yet: submitting only shows a message.
//   TODO: connect to real sign-in when it is ready.

import React, { useEffect, useRef, useState } from 'react'

import type { Demo } from '@/types/demo'

import { getDemoVisual } from './demoVisuals'
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, LockIcon, ThirdEyeLogo } from './icons'

type Props = {
  /** The demo it was opened from, if any. */
  demo?: Demo
  onClose: () => void
}

export function LoginModal({ demo, onClose }: Props) {
  const [message, setMessage] = useState('')
  const emailRef = useRef<HTMLInputElement>(null)

  // While the popup is open: Esc closes it, the page behind cannot scroll,
  // and the cursor starts in the email box. On close, focus goes back to the button that opened it.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    emailRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = oldOverflow
      opener?.focus()
    }
  }, [onClose])

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault() // stop the browser from reloading the page
    setMessage('Sign-in is not connected yet.')
  }

  const visual = demo ? getDemoVisual(demo) : null

  return (
    <div
      className="overlay"
      // Close only when the dark background itself is clicked, not the white box.
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="login-title">
        <div className="mtop">
          <ThirdEyeLogo />
          <button type="button" className="x" aria-label="Close" onClick={onClose}>
            <CloseIcon />
          </button>
        </div>

        <h3 id="login-title">Sign in to DemoCentral.ai</h3>
        <div className="lock">
          <LockIcon size={16} />
          {demo ? 'Sign in to access this demo.' : 'Sign in to access the demos.'}
        </div>

        {demo && visual && (
          <span className="demo">
            <i style={{ background: visual.iconBg }}>
              <visual.Icon size={13} strokeWidth={2.5} />
            </i>
            {demo.name}
          </span>
        )}

        <form onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email</label>
          <input
            ref={emailRef}
            id="login-email"
            className="input"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="name@company.com"
            required
          />

          <div className="lbl">
            <label htmlFor="login-password">Password</label>
            {/* TODO: link to a reset-password page when sign-in exists. */}
            <a>Forgot Password?</a>
          </div>
          <input
            id="login-password"
            className="input"
            type="password"
            name="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            required
          />

          <button type="submit" className="btn submit">
            Sign In <ArrowRightIcon />
          </button>
        </form>

        {message && (
          <p className="hint" role="status">
            {message}
          </p>
        )}

        <button type="button" className="back" onClick={onClose}>
          <ArrowLeftIcon />
          Back to Solutions
        </button>
      </div>
    </div>
  )
}
