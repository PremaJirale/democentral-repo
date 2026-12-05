// The big logo on the /admin sign-in page (Payload: admin.components.graphics.Logo).
import React from 'react'

export default function AdminLogo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/thirdeye-logo.png" alt="ThirdEye Data" width={248} height={64} />
      <span style={{ fontSize: 20, fontWeight: 700 }}>DemoCentral.ai Admin</span>
    </div>
  )
}
