// Icons for the demo detail page, copied from the design (Demo_Detail_*.html, the "P" list).
// Each one is the inside of a 24x24 outline SVG. They are fixed strings written by us, not user input.

import React from 'react'

import { type DetailIconName, PATHS } from './detailIconPaths'

export type { DetailIconName }

export function DetailIcon({ name, size = 22 }: { name: DetailIconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: PATHS[name] ?? PATHS.doc }}
    />
  )
}
