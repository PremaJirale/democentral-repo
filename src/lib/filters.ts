// Catalog filtering. Plain TypeScript with no React, so it can be unit-tested on its own.
//
// Rules:
// - Retired demos are always hidden.
// - Inside ONE group (e.g. technologies), picking several options matches ANY of them (OR).
// - Across DIFFERENT groups (technologies + industries + search), a demo must match ALL of them (AND).
// - An empty or missing group means "no filter" for that group.
// - Search: every word typed must appear somewhere in the demo's name, tagline,
//   technologies or industries (not case-sensitive). "vision retail" needs both words.

import { type Demo, type Industry, INDUSTRIES, type Technology, TECHNOLOGIES } from '@/types/demo'

export type DemoFilters = {
  technologies?: Technology[]
  industries?: Industry[]
  /** Free text from the search box. */
  query?: string
}

/** True when nothing is selected, or the demo has at least one of the selected values. */
function matchesAny<T>(demoValues: T[], selected: T[] | undefined): boolean {
  if (!selected || selected.length === 0) return true
  return selected.some((value) => demoValues.includes(value))
}

/** True when the search box is empty, or every typed word is found in the demo's text. */
export function matchesQuery(demo: Demo, query: string | undefined): boolean {
  const words = (query ?? '').toLowerCase().split(/\s+/).filter(Boolean)
  if (words.length === 0) return true
  const text = [demo.name, demo.tagline, ...demo.technologies, ...demo.industries]
    .join(' ')
    .toLowerCase()
  return words.every((word) => text.includes(word))
}

export function isVisible(demo: Demo): boolean {
  return demo.status !== 'retired'
}

export function filterDemos(demos: Demo[], filters: DemoFilters = {}): Demo[] {
  return demos.filter(
    (demo) =>
      isVisible(demo) &&
      matchesAny(demo.technologies, filters.technologies) &&
      matchesAny(demo.industries, filters.industries) &&
      matchesQuery(demo, filters.query),
  )
}

export type OptionCounts<T extends string> = {
  /** How many demos match when nothing in this group is selected (the "All" count). */
  total: number
  /** How many demos would match for each option. */
  counts: Record<T, number>
}

/** Counts for the filter buttons: they follow the OTHER filters, but ignore this group's own choice.
 *  Example: with "Healthcare" picked, the LLM button shows how many healthcare demos use LLM. */
function countOptions<T extends string>(
  demos: Demo[],
  filters: DemoFilters,
  group: 'technologies' | 'industries',
  options: readonly T[],
): OptionCounts<T> {
  const base = filterDemos(demos, { ...filters, [group]: [] })
  const counts = {} as Record<T, number>
  for (const option of options) {
    counts[option] = base.filter((d) => (d[group] as string[]).includes(option)).length
  }
  return { total: base.length, counts }
}

export function countTechnologies(demos: Demo[], filters: DemoFilters = {}) {
  return countOptions<Technology>(demos, filters, 'technologies', TECHNOLOGIES)
}

export function countIndustries(demos: Demo[], filters: DemoFilters = {}) {
  return countOptions<Industry>(demos, filters, 'industries', INDUSTRIES)
}
