// The demo detail page (/demos/<slug>), built from the approved design
// (Demo_Detail_Intelligent_Document_Automation.html), plus extra sections for richer demos.
//
// Section order: hero → product → problem → solutions → how it works → features → business value →
// video → highlight → tech stack → where it fits → call to action → footer.
// Every section is optional: a section with no content is left out completely (never shown empty).
// Plain and tinted (light green) sections take turns, counted over the sections that are shown.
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
import { APPLICATION_ICON, DetailIcon } from './detailIcons'

const FEATURE_COLORS = ['var(--green)', 'var(--blue)', 'var(--orange)']

/** "01", "02", … like the design. */
const num = (i: number) => String(i + 1).padStart(2, '0')

/** True when a list has at least one item (missing or empty lists hide their section). */
const has = <T,>(list: T[] | undefined): list is T[] => Array.isArray(list) && list.length > 0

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

/** Eyebrow + heading (+ optional line) at the top of a section. */
function SectionHead({ eyebrow, title, text }: { eyebrow: string; title: React.ReactNode; text?: string }) {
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

  // ---------- Build the sections that have content, in order ----------
  const sections: React.ReactNode[] = []
  let bandCount = 0 // how many plain/tinted "band" sections are shown so far
  let lastTinted = false

  /** Adds a normal section; tinted and plain take turns, starting with tinted. */
  function addBand(key: string, content: React.ReactNode, id?: string) {
    const tinted = bandCount++ % 2 === 0
    lastTinted = tinted
    sections.push(
      <section key={key} className={tinted ? 'dp-s dp-tinted' : 'dp-s'} id={id}>
        <div className="dp-wrap">{content}</div>
      </section>,
    )
  }

  // PRODUCT INTRO (plain, not counted in the turns)
  if (d.product) {
    const p = d.product
    sections.push(
      <section key="product" className="dp-s">
        <div className="dp-wrap">
          <div className={p.art ? 'dp-product' : 'dp-product dp-product-solo'}>
            <div>
              <span className="dp-chip">
                {p.badgeIcon && <DetailIcon name={p.badgeIcon} size={16} />}
                {p.badge}
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <DemoLaunch demo={demo} className="dp-btn dp-btn-g">
                Launch Demo
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </DemoLaunch>
            </div>
            {/* The picture is a fixed SVG from our own data file (not user input). */}
            {p.art && <div className="dp-pviz" dangerouslySetInnerHTML={{ __html: p.art }} />}
          </div>
        </div>
      </section>,
    )
    lastTinted = false
  }

  // PROBLEM
  if (has(d.problems)) {
    addBand(
      'problems',
      <>
        <SectionHead eyebrow="The problem" title="Challenges this solution addresses" />
        <div className="dp-grid4">
          {d.problems.map((p, i) => (
            <div key={i} className="dp-pcard">
              <div className="dp-n">{num(i)}</div>
              {p.title && <h3>{p.title}</h3>}
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </>,
    )
  }

  // SOLUTIONS
  if (has(d.solutions)) {
    addBand(
      'solutions',
      <>
        <SectionHead eyebrow="How it helps" title="Solutions offered" />
        <div className="dp-grid4">
          {d.solutions.map((s) => (
            <div key={s.title} className="dp-scard">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </>,
    )
  }

  // HOW IT WORKS
  if (has(d.howItWorks)) {
    addBand(
      'how',
      <>
        {/* TODO: heading text is a placeholder (not in the design); confirm with marketing. */}
        <SectionHead eyebrow="How it works" title="Step by step" />
        <div className="dp-grid4">
          {d.howItWorks.map((s, i) => (
            <div key={s.title} className="dp-step">
              <span className="dp-stepn">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </>,
    )
  }

  // FEATURES (key capabilities)
  if (has(d.features)) {
    addBand(
      'features',
      <>
        {/* TODO: the default heading (when featuresTitle is missing) is a placeholder; confirm with marketing. */}
        <SectionHead eyebrow="Key capabilities" title={d.featuresTitle ?? `Features of the ${demo.name}`} />
        <div className="dp-grid3">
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
    )
  }

  // BUSINESS VALUE
  if (has(d.value)) {
    addBand(
      'value',
      <>
        {/* TODO: heading text is a placeholder (not in the design); confirm with marketing. */}
        <SectionHead eyebrow="Business value" title="What it delivers" />
        <div className="dp-vgrid">
          {d.value.map((v) => (
            <div key={v.title} className="dp-vcard">
              <div className="dp-metric">{v.metric}</div>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </>,
    )
  }

  // VIDEO
  if (d.video) {
    addBand(
      'video',
      <>
        <SectionHead eyebrow="See it in action" title={d.video.title} />
        <button type="button" className="dp-video" data-soon="video">
          <div>
            <span className="dp-play">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <b>Watch the walkthrough</b>
            <span className="dp-len">{d.video.length}</span>
          </div>
        </button>
      </>,
      'walkthrough',
    )
  }

  // HIGHLIGHT (its own green box; not counted in the turns).
  // Like the design, it sits close under a plain section (no top padding).
  if (d.highlight) {
    const h = d.highlight
    sections.push(
      <section key="highlight" className="dp-s" style={lastTinted ? undefined : { paddingTop: 0 }}>
        <div className="dp-wrap">
          <div className="dp-highlight">
            <div>
              <h2>
                {h.title.before}
                <em>{h.title.em}</em>
                {h.title.after}
              </h2>
              <p className="dp-sub">{h.sub}</p>
            </div>
            <div className="dp-plist">
              {h.points.map((p, i) => (
                <div key={i}>
                  <b>{num(i)}</b>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>,
    )
    lastTinted = false
  }

  // TECH STACK
  if (has(d.techStack)) {
    addBand(
      'stack',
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
    )
  }

  // WHERE IT FITS: text, industry tiles and/or use cases
  if (d.industryText || has(d.applications) || has(d.useCases)) {
    addBand(
      'fits',
      <>
        <SectionHead
          eyebrow="Where it fits"
          title={has(d.applications) ? 'Industry applications' : 'Use cases'}
          text={d.industryText}
        />
        {has(d.applications) && (
          <div className="dp-inds">
            {d.applications.map((a) => (
              <div key={a} className="dp-ind">
                <span>
                  <DetailIcon name={APPLICATION_ICON[a] ?? 'doc'} />
                </span>
                {a}
              </div>
            ))}
          </div>
        )}
        {has(d.useCases) && (
          <div className="dp-grid4">
            {d.useCases.map((u) => (
              <div key={u.title} className="dp-ucard">
                <h3>{u.title}</h3>
                <p>{u.text}</p>
              </div>
            ))}
          </div>
        )}
      </>,
    )
  }

  return (
    <DetailShell demoName={demo.name}>
      {/* ---------- HERO ---------- */}
      <header className="dp-hero">
        <div className="dp-ring" />
        <div className="dp-wrap">
          <DetailNav />
          <BackToSolutions />

          <div className="dp-hgrid">
            <div>
              <div className="dp-htitle">
                <span className="dp-hicon">
                  <DetailIcon name={d.heroIcon ?? 'doc'} size={34} />
                </span>
                <div>
                  <h1>{demo.name}</h1>
                  {d.overview && <p className="dp-lead">{d.overview}</p>}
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
              {/* Without a video section, the Walkthrough button is hidden and Brochure takes the full row. */}
              <div className="dp-row" style={d.video ? undefined : { gridTemplateColumns: '1fr' }}>
                <button type="button" className="dp-btn dp-btn-o" data-soon="brochure">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
                  </svg>
                  Brochure
                </button>
                {d.video && (
                  <a className="dp-btn dp-btn-o" href="#walkthrough">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    Walkthrough
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        {sections}

        {/* ---------- CTA ---------- */}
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
