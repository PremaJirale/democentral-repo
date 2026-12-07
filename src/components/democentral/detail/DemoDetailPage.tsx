// The demo detail page (/demos/<slug>), built from the approved design
// (Demo_Detail_Intelligent_Document_Automation.html).
//
// ONE FIXED TEMPLATE: every demo shows the same sections, in the same order, with the same headings.
// Only the content changes (it comes from src/data/demoDetails.ts, where every section is required):
//   1 hero → 2 product intro → 3 the problem → 4 solutions offered → 5 how it works →
//   (agents: only for demos tagged "Agentic AI" in the CMS) → 6 key features → 7 business value →
//   8 demo walkthrough → 9 where it fits → 10 tech stack → 11 call to action → footer.
// Plain and light green sections take turns.
//
// - `demo` (name, technologies, industries, status) comes from the CMS.
// - `detail` (all the long texts) comes from src/data/demoDetails.ts.
// Buttons: "Open Demo" / "Launch Demo" open the real demo in a new tab when the demo is live and has
// a demo_url; otherwise they show the "coming soon" popup. Brochure, video, "Book a demo" and
// "Talk to ThirdEye" always show the popup for now. The popup lives in DetailShell.

import React from 'react'

import type { DemoDetail } from '@/data/demoDetails'
import type { Demo } from '@/types/demo'

import { BackToSolutions, DetailFooter, DetailNav } from './DetailChrome'
import { DetailShell } from './DetailShell'
import { DetailIcon } from './detailIcons'

const FEATURE_COLORS = ['var(--green)', 'var(--blue)', 'var(--orange)']

/** "01", "02", … like the design. */
const num = (i: number) => String(i + 1).padStart(2, '0')

// ---------- Card grids: never leave one card alone on the last row ----------
// For each kind of grid and each screen size, the column counts to try, best first.
// pickColumns() takes the first one that divides the cards evenly (4 → 4, 6 → 3 + 3, 8 → 4 + 4);
// if none does, the first one that leaves at least 2 cards on the last row (5 → 3 + 2, 7 → 4 + 3).
type GridKind = 'cards' | 'features' | 'value'
const COLUMN_CHOICES: Record<GridKind, { desktop: number[]; tablet: number[]; phone: number[] }> = {
  // problems, solutions, how it works, agents, use cases (the design: 4 per row, 2 on tablet)
  cards: { desktop: [4, 5, 3, 2], tablet: [2, 3, 4], phone: [1] },
  // features (the design: 3 per row, 2 on tablet)
  features: { desktop: [3, 4, 2], tablet: [2, 3], phone: [1] },
  // business value cards
  value: { desktop: [5, 4, 3], tablet: [3, 2, 4], phone: [1] },
}

function pickColumns(count: number, choices: number[]): number {
  if (count <= 1) return 1
  const options = choices.filter((c) => c <= count) // never more columns than cards
  for (const c of options) if (c > 1 && count % c === 0) return c // divides evenly
  for (const c of options) if (count % c >= 2) return c // last row has 2 or more
  return 1
}

/** Column counts for a grid, passed to the CSS as --cols-d / --cols-t / --cols-p (see detail.css). */
function gridColumns(count: number, kind: GridKind) {
  const c = COLUMN_CHOICES[kind]
  return {
    '--cols-d': pickColumns(count, c.desktop),
    '--cols-t': pickColumns(count, c.tablet),
    '--cols-p': pickColumns(count, c.phone),
  } as React.CSSProperties
}

/** Props for a "cards" grid: 5 per row uses the slightly tighter 5-card spacing. */
function cardGrid(count: number) {
  const desktop = pickColumns(count, COLUMN_CHOICES.cards.desktop)
  return { className: `${desktop === 5 ? 'dp-grid5' : 'dp-grid4'} dp-cols`, style: gridColumns(count, 'cards') }
}

/** "Open Demo" / "Launch Demo": the real demo in a new tab if the demo is live and has a link,
 *  otherwise a button that shows the "Demo coming soon" popup. */
function DemoLaunch({ demo, className, children }: { demo: Demo; className: string; children: React.ReactNode }) {
  if (demo.status === 'live' && demo.demo_url) {
    return (
      <a className={className} href={demo.demo_url} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={className} data-soon="demo">
      {children}
    </button>
  )
}

/** Eyebrow + heading (+ an optional short line) at the top of a section. */
function SectionHead({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="dp-shead">
      <div className="dp-eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

export function DemoDetailPage({ demo, detail }: { demo: Demo; detail: DemoDetail }) {
  const d = detail
  const p = d.product
  const showAgents = demo.technologies.includes('Agentic AI') && (d.agents?.length ?? 0) > 0

  // Plain and light green sections take turns, starting with light green after the product intro.
  // band() is called in page order, so the turns follow the sections that are shown.
  let bandCount = 0
  const band = (content: React.ReactNode, id?: string) => {
    const tinted = bandCount++ % 2 === 0
    return (
      <section className={tinted ? 'dp-s dp-tinted' : 'dp-s'} id={id}>
        <div className="dp-wrap">{content}</div>
      </section>
    )
  }

  return (
    <DetailShell demoName={demo.name}>
      {/* ---------- 1 HERO ---------- */}
      <header className="dp-hero">
        <div className="dp-ring" />
        <div className="dp-wrap">
          <DetailNav />
          <BackToSolutions />

          <div className="dp-hgrid">
            <div>
              <div className="dp-htitle">
                <span className="dp-hicon">
                  <DetailIcon name={d.heroIcon} size={34} />
                </span>
                <div>
                  <h1>{demo.name}</h1>
                  <p className="dp-lead">{d.overview}</p>
                  <div className="dp-tags">
                    {demo.technologies.map((t) => (
                      <span key={t} className="dp-tag t">
                        {t}
                      </span>
                    ))}
                    {demo.industries.map((i) => (
                      <span key={i} className="dp-tag">
                        {i}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="dp-actions">
              <div className="dp-status">
                <i />
                <span>{demo.status === 'live' ? 'Live demo available' : 'Demo coming soon'}</span>
              </div>
              <DemoLaunch demo={demo} className="dp-btn dp-btn-y">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" />
                </svg>
                Open Demo in New Tab
              </DemoLaunch>
              <div className="dp-row">
                <button type="button" className="dp-btn dp-btn-o" data-soon="brochure">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
                  </svg>
                  Brochure
                </button>
                <a className="dp-btn dp-btn-o" href="#walkthrough">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Walkthrough
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* ---------- 2 PRODUCT INTRO (plain, not counted in the turns) ---------- */}
        <section className="dp-s">
          <div className="dp-wrap">
            <div className="dp-product">
              <div>
                <span className="dp-chip">{p.badge}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <DemoLaunch demo={demo} className="dp-btn dp-btn-g">
                  Launch Demo
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </DemoLaunch>
              </div>
              {/* Always 4 stat tiles, shown 2 + 2. */}
              <div className="dp-stats">
                {p.stats.map((s) => (
                  <div key={s.label} className="dp-stat">
                    <b>{s.value}</b>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- 3 THE PROBLEM ---------- */}
        {band(
          <>
            <SectionHead eyebrow="The problem" title="Challenges this solution addresses" />
            <div {...cardGrid(d.problems.length)}>
              {d.problems.map((item, i) => (
                <div key={item.title} className="dp-pcard">
                  <div className="dp-n">{num(i)}</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </>,
        )}

        {/* ---------- 4 SOLUTIONS OFFERED ---------- */}
        {band(
          <>
            <SectionHead eyebrow="How it helps" title="Solutions offered" />
            <div {...cardGrid(d.solutions.length)}>
              {d.solutions.map((s) => (
                <div key={s.title} className="dp-scard">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </>,
        )}

        {/* ---------- 5 HOW IT WORKS ---------- */}
        {band(
          <>
            {/* TODO: the heading "Step by step" is a placeholder (not in the design); confirm with marketing. */}
            <SectionHead eyebrow="How it works" title="Step by step" />
            <div {...cardGrid(d.howItWorks.length)}>
              {d.howItWorks.map((s, i) => (
                <div key={s.title} className="dp-step">
                  <span className="dp-stepn">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </>,
        )}

        {/* ---------- AGENTS: only for demos tagged "Agentic AI" in the CMS ---------- */}
        {showAgents &&
          band(
            <>
              {/* TODO: eyebrow and heading are placeholders (not in the design); confirm with marketing. */}
              <SectionHead eyebrow="Meet the agents" title="The AI agents" text={d.agentsIntro} />
              <div {...cardGrid(d.agents!.length)}>
                {d.agents!.map((a) => (
                  <div key={a.name} className="dp-agent">
                    <h3>{a.name}</h3>
                    <span className="dp-role">{a.role}</span>
                    <p>{a.text}</p>
                  </div>
                ))}
              </div>
            </>,
          )}

        {/* ---------- 6 KEY FEATURES ---------- */}
        {band(
          <>
            <SectionHead eyebrow="Key capabilities" title="Key features" />
            <div className="dp-grid3 dp-cols" style={gridColumns(d.features.length, 'features')}>
              {d.features.map((f, i) => (
                <div key={f.title} className="dp-fcard">
                  <span className="dp-fi" style={{ background: FEATURE_COLORS[i % 3] }}>
                    <DetailIcon name={f.icon} />
                  </span>
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </>,
        )}

        {/* ---------- 7 BUSINESS VALUE ---------- */}
        {band(
          <>
            {/* TODO: the heading "What it delivers" is a placeholder (not in the design); confirm with marketing. */}
            <SectionHead eyebrow="Business value" title="What it delivers" />
            <div className="dp-vgrid dp-cols" style={gridColumns(d.value.length, 'value')}>
              {d.value.map((v) => (
                <div key={v.title} className="dp-vcard">
                  <div className="dp-metric">{v.metric}</div>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              ))}
            </div>
          </>,
        )}

        {/* ---------- 8 DEMO WALKTHROUGH (shows the "coming soon" popup) ---------- */}
        {band(
          <>
            <SectionHead eyebrow="See it in action" title="Demo walkthrough" />
            <button type="button" className="dp-video" data-soon="video">
              <div>
                <span className="dp-play">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                <b>Watch the walkthrough</b>
                <span className="dp-len">{d.videoLength}</span>
              </div>
            </button>
          </>,
          'walkthrough',
        )}

        {/* ---------- 9 WHERE IT FITS: the industry tags from the CMS + 4 use cases ---------- */}
        {band(
          <>
            {/* TODO: the heading "Use cases" is a placeholder (not in the design); confirm with marketing. */}
            <SectionHead eyebrow="Where it fits" title="Use cases" />
            <div className="dp-fittags">
              {demo.industries.map((i) => (
                <span key={i} className="dp-chip">
                  {i}
                </span>
              ))}
            </div>
            <div {...cardGrid(d.useCases.length)}>
              {d.useCases.map((u) => (
                <div key={u.title} className="dp-ucard">
                  <h3>{u.title}</h3>
                  <p>{u.text}</p>
                </div>
              ))}
            </div>
          </>,
        )}

        {/* ---------- 10 TECH STACK ---------- */}
        {band(
          <>
            {/* TODO: eyebrow text is a placeholder (not in the design); confirm with marketing. */}
            <SectionHead eyebrow="Under the hood" title="Tech stack" />
            <div className="dp-stack">
              {d.techStack.map((t) => (
                <div key={t.name} className="dp-stackitem">
                  <b>{t.name}</b>
                  <span>{t.role}</span>
                </div>
              ))}
            </div>
          </>,
        )}

        {/* ---------- 11 CALL TO ACTION (the design's text, the same on every page) ---------- */}
        <section className="dp-s">
          <div className="dp-wrap">
            <div className="dp-cta">
              <h2>Ready to see this in action?</h2>
              <p>We tailor the demo to your data, workflows and business goals.</p>
              <div className="dp-btns">
                <DemoLaunch demo={demo} className="dp-btn dp-btn-y">
                  Open Demo in New Tab
                </DemoLaunch>
                <button type="button" className="dp-btn dp-btn-w" data-soon="booking">
                  Book a Personalised Demo
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <DetailFooter />
    </DetailShell>
  )
}
