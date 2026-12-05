// The small icon in the /admin menu bar (Payload: admin.components.graphics.Icon).
// Uses the elephant from our logo (public/thirdeye-icon.png).
import React from 'react'

export default function AdminIcon() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/thirdeye-icon.png" alt="ThirdEye Data" width={24} height={24} />
  )
}
