'use client'
// The whole DemoCentral landing page.
// "use client" means this runs in the browser too, because it has things you click
// (filters, the login popup and dark mode).
//
// Demos come in as a prop (from src/app/(site)/page.tsx), so later they can come from the CMS
// without changing this file.

import React, { useCallback, useRef, useState, useSyncExternalStore } from 'react'

import {
  countIndustries,
  countTechnologies,
  type DemoFilters,
  filterDemos,
  isVisible,
} from '@/lib/filters'
import { type Demo, type Industry, INDUSTRIES, type Technology, TECHNOLOGIES } from '@/types/demo'

import { DemoCard } from './DemoCard'
import {
  ArrowRightIcon,
  BotIcon,
  ChartIcon,
  ChevronRightIcon,
  EyeIcon,
  GridIcon,
  LockIcon,
  MoonIcon,
  PlayIcon,
  SearchIcon,
  ThirdEyeLogo,
  WorkflowIcon,
} from './icons'
import { LoginModal } from './LoginModal'

// The key used to remember light/dark mode in the browser (also read in src/app/(site)/layout.tsx).
const THEME_KEY = 'dc-theme'

// Dark mode is the "dark" class on <html> (set early by the layout from the saved choice).
// useSyncExternalStore reads it and re-reads it whenever that class changes.
function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => observer.disconnect()
}
const isDarkNow = () => document.documentElement.classList.contains('dark')
const isDarkOnServer = () => false // the server cannot know the saved choice

// Fixed design content (not demo data).
const CATEGORIES = [
  { title: 'Computer Vision', text: 'See, count and inspect what cameras capture.', Icon: EyeIcon, bg: 'var(--blue)' },
  { title: 'Intelligent Automation', text: 'Take the manual work out of documents and forms.', Icon: WorkflowIcon, bg: 'var(--green)' },
  { title: 'Predictive Analytics', text: 'Spot problems early and plan ahead with your data.', Icon: ChartIcon, bg: 'var(--orange)' },
  { title: 'Agentic AI', text: 'AI agents that research, answer and act on tasks.', Icon: BotIcon, bg: 'var(--yellow)', color: '#2a2100' },
]

// Like the 18-demo HTML, the menu links go to the catalog; "Agentic AI" also selects that filter.
// TODO: point them to their own pages when those exist.
const MENU = ['Home', 'Solutions', 'Industries', 'Technologies', 'Agentic AI']

type Props = { demos: Demo[] }

export function LandingPage({ demos }: Props) {
  // Which technology pills are selected. Empty list = "All".
  const [selectedTech, setSelectedTech] = useState<Technology[]>([])
  // What is typed in the search box.
  const [query, setQuery] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)
  // The industry dropdown ('' = "All industries").
  const [industry, setIndustry] = useState<Industry | ''>('')

  const filters: DemoFilters = {
    technologies: selectedTech,
    industries: industry ? [industry] : [],
    query,
  }
  const shown = filterDemos(demos, filters)
  const totalDemos = demos.filter(isVisible).length
  // Numbers shown on the pills and in the dropdown.
  const techCounts = countTechnologies(demos, filters)
  const industryCounts = countIndustries(demos, filters)
  const anyFilter = selectedTech.length > 0 || industry !== '' || query.trim() !== ''

  function toggleTech(tech: Technology) {
    setSelectedTech((current) =>
      current.includes(tech) ? current.filter((t) => t !== tech) : [...current, tech],
    )
  }

  function clearFilters() {
    setSelectedTech([])
    setIndustry('')
    setQuery('')
  }

  // The 🔍 in the menu: scroll down to the catalog and put the cursor in the search box.
  function goToSearch() {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })
    searchRef.current?.focus({ preventScroll: true })
  }

  // Login popup: is it open, and which demo (if any) opened it.
  const [login, setLogin] = useState<{ open: boolean; demo?: Demo }>({ open: false })

  function openLogin(demo?: Demo) {
    setLogin({ open: true, demo })
  }
  // useCallback keeps this the same function between renders, so the popup does not reset itself.
  const closeLogin = useCallback(() => setLogin({ open: false }), [])

  // Dark mode: the "dark" class on <html> switches the colours (see .dark in site.css).
  const dark = useSyncExternalStore(subscribeToTheme, isDarkNow, isDarkOnServer)

  function toggleDark() {
    const next = !dark
    document.documentElement.classList.toggle('dark', next) // `dark` updates by itself (see above)
    try {
      localStorage.setItem(THEME_KEY, next ? 'dark' : 'light')
    } catch {
      // Storage can be blocked (e.g. private mode); dark mode still works for this visit.
    }
  }

  return (
    <>
      <header className="hero">
        <div className="ring" style={{ width: 620, height: 620, right: -170, top: 110 }} />
        <div className="ring" style={{ width: 880, height: 880, right: -300, top: -20 }} />
        <div className="wrap">
          <nav>
            <div className="brand">
              <ThirdEyeLogo />
              <div>
                <b>
                  DemoCentral<span>.ai</span>
                </b>
                <small>by ThirdEye Data</small>
              </div>
            </div>
            <div className="menu">
              {MENU.map((item) => (
                <a
                  key={item}
                  className={item === 'Home' ? 'on' : undefined}
                  href={item === 'Home' ? '/' : '#catalog'}
                  onClick={item === 'Agentic AI' ? () => setSelectedTech(['Agentic AI']) : undefined}
                >
                  {item}
                </a>
              ))}
              <button type="button" className="msearch" aria-label="Search demos" onClick={goToSearch}>
                <SearchIcon size={18} />
              </button>
            </div>
            <div className="navr">
              <button
                type="button"
                className="iconbtn"
                aria-label="Dark mode"
                aria-pressed={dark}
                onClick={toggleDark}
              >
                <MoonIcon />
              </button>
              <button type="button" className="btn login" onClick={() => openLogin()}>
                Login
              </button>
            </div>
          </nav>

          <div className="hc">
            <span className="pill">
              <i />
              AI Demo Showcase by ThirdEye Data
            </span>
            <h1>
              Explore AI Solutions Built for
              <br />
              <span>Real-World Business Challenges</span>
            </h1>
            <p className="sub">
              Discover AI demos for computer vision, intelligent automation, predictive analytics, and
              agentic AI.
            </p>
            <div className="ctas">
              <a className="btn w" href="#catalog">
                Explore Solutions <ArrowRightIcon />
              </a>
              <button type="button" className="btn o" onClick={() => openLogin()}>
                Sign In
              </button>
            </div>
          </div>
          {/* The featured demo strip from the design was removed on request.
              The `featured` field stays in the data in case it is wanted again. */}
        </div>
      </header>

      <main className="wrap">
        <section className="cats">
          {CATEGORIES.map(({ title, text, Icon, bg, color }) => (
            <div className="cat" key={title}>
              <span className="ic" style={{ background: bg, color }}>
                <Icon />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </section>

        <section id="catalog">
          <div className="cathead">
            <div>
              <div className="eyebrow">SOLUTIONS CATALOG</div>
              <h2>Pick a demo to explore</h2>
              <p>Browse freely. Sign in when you want to open one.</p>
            </div>
            <div className="count" role="status">
              Showing <b>{shown.length}</b> of {totalDemos} demos
            </div>
          </div>

          <div className="filterbar">
            <div className="filters" role="group" aria-label="Filter by technology">
              <button
                type="button"
                className={selectedTech.length === 0 ? 'on' : undefined}
                aria-pressed={selectedTech.length === 0}
                onClick={() => setSelectedTech([])}
              >
                All<span>{techCounts.total}</span>
              </button>
              {TECHNOLOGIES.map((tech) => {
                const on = selectedTech.includes(tech)
                const n = techCounts.counts[tech]
                // Only "All" shows a number (on request). The count is still used to
                // hide options with no demos, like the HTML (but never a selected one).
                if (n === 0 && !on) return null
                return (
                  <button
                    type="button"
                    key={tech}
                    className={on ? 'on' : undefined}
                    aria-pressed={on}
                    onClick={() => toggleTech(tech)}
                  >
                    {tech}
                  </button>
                )
              })}
            </div>

            <select
              className="select"
              aria-label="Filter by industry"
              value={industry}
              onChange={(e) => setIndustry(e.target.value as Industry | '')}
            >
              <option value="">All industries</option>
              {INDUSTRIES.map((name) => {
                const n = industryCounts.counts[name]
                if (n === 0 && name !== industry) return null
                return (
                  <option key={name} value={name}>
                    {name} ({n})
                  </option>
                )
              })}
            </select>

            <label className="search">
              <SearchIcon size={18} />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search demos, technologies or industries"
                aria-label="Search demos"
              />
            </label>

            {anyFilter && (
              <button type="button" className="clear" onClick={clearFilters}>
                Clear filters
              </button>
            )}
          </div>

          <div className="grid">
            {shown.length > 0 ? (
              <>
                {shown.map((demo) => (
                  <DemoCard key={demo.slug} demo={demo} />
                ))}
                <div className="more">
                  <h3>More demos are on the way</h3>
                  <p>New agentic AI demos join the catalog as they are ready.</p>
                  <button type="button" className="btn" onClick={() => openLogin()}>
                    Sign In for access
                  </button>
                </div>
              </>
            ) : (
              <div className="empty" role="status">
                <b>No demos match these filters</b>
                Try a different word, technology or industry.
                <br />
                <button type="button" className="btn" onClick={clearFilters}>
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <section className="how" id="how">
        <div className="wrap">
          <h2>How it works</h2>
          <p className="lead">Three steps from browsing to a working demo.</p>
          <div className="steps">
            <div className="connector" />
            <span className="arrowdot" style={{ left: 'calc(33.33% - 11px)' }}>
              <ChevronRightIcon />
            </span>
            <span className="arrowdot" style={{ left: 'calc(66.66% - 11px)' }}>
              <ChevronRightIcon />
            </span>
            <div className="step">
              <span className="num">1</span>
              <span className="ic" style={{ background: 'var(--blue)' }}>
                <GridIcon size={26} />
              </span>
              <h3>Browse the catalog</h3>
              <p>
                See every demo and what it does.
                <br />
                No sign in needed.
              </p>
            </div>
            <div className="step">
              <span className="num">2</span>
              <span className="ic" style={{ background: 'var(--yellow)', color: '#2a2100' }}>
                <LockIcon size={26} />
              </span>
              <h3>Sign in</h3>
              <p>Use your work email to open the demos you choose.</p>
            </div>
            <div className="step">
              <span className="num">3</span>
              <span className="ic" style={{ background: 'var(--green)' }}>
                <PlayIcon size={26} />
              </span>
              <h3>Try the demo</h3>
              <p>Explore the solution and see how it works.</p>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="brand">
            <ThirdEyeLogo />
            <div style={{ fontSize: 15 }}>
              <b style={{ fontSize: 15 }}>DemoCentral.ai</b> by ThirdEye Data
            </div>
          </div>
          {/* TODO: link these when the pages exist. */}
          <div className="links">
            <a>About</a>
            <a>Contact</a>
            <a>Privacy Policy</a>
            <a>Terms</a>
          </div>
        </div>
      </footer>

      {login.open && <LoginModal demo={login.demo} onClose={closeLogin} />}
    </>
  )
}
