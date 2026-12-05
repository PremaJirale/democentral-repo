// The layout for the public DemoCentral site.
// It has its own <html> and <body>, so the template's layout and Tailwind styles
// are not used here, and site.css is not used by /admin.

import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import React from 'react'

import './site.css'

// Inter is the font the design uses. next/font is part of Next.js (not a new library):
// it downloads the font once and serves it from our own site.
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

export const metadata: Metadata = {
  title: 'DemoCentral.ai by ThirdEye Data',
}

// Runs before the page is shown: if the visitor chose dark mode last time, switch to it now,
// so the page does not flash light first. ('dc-theme' is saved by the moon button.)
const applySavedTheme = `try{if(localStorage.getItem('dc-theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the script above may add the "dark" class before React starts,
    // which is expected, so React should not warn about it.
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applySavedTheme }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
