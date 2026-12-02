#!/usr/bin/env bun
/**
 * Check guidance-first distillation contracts (manifest schema_version 2).
 * Establishes structure and traceability only, not factual or UI correctness.
 *
 * Usage: bun validate-guidance.ts path/to/<component>-distillation.json
 * All manifest paths, including evidence links, are relative to the manifest file,
 * so the skill validates wherever it is installed.
 * Read-only. Exits nonzero when any contract fails.
 */
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'

const AUTHORITIES = new Set(['normative', 'guidance', 'observed', 'inference'])
const GUIDE_WORDS = { min: 900, max: 2000 }
const CASE_WORDS_MAX = 3000

interface DecisionPoint {
  id: string
  question: string
  why: string
  options: Array<{ option: string; consequence: string }>
  lean: string | null
  authority: string
  evidence: string[]
  criteria: string[]
}
interface CaseEntry { id: string; title: string; applies_when?: string; criteria: string[]; decisions?: string[] }
interface Manifest {
  schema_version: number
  component: string
  source: string
  source_sha256: string
  guide: string
  use_cases: string
  research_date: string
  decision_points: DecisionPoint[]
  cases: CaseEntry[]
  supplemental_checks: CaseEntry[]
}

const errors: string[] = []
const requireThat = (condition: unknown, message: string): void => {
  if (!condition) errors.push(message)
}

const wordCount = (text: string): number => text.split(/\s+/).filter(Boolean).length

/** GitHub-style heading slugs plus explicit `<a id>` anchors; code fences ignored. */
function headingAnchors(markdown: string): Set<string> {
  const withoutFences = markdown.replace(/^```[\s\S]*?^```.*$/gm, '')
  const anchors = new Set<string>()
  for (const match of withoutFences.matchAll(/<a\s+(?:id|name)=["']([^"']+)["']/gi)) anchors.add(match[1])
  const seenCounts = new Map<string, number>()
  for (const match of withoutFences.matchAll(/^#{1,6}\s+(.+)$/gm)) {
    const slug = match[1].trim().toLowerCase().replace(/ /g, '-').replace(/[^\p{L}\p{N}_-]/gu, '')
    const count = seenCounts.get(slug) ?? 0
    seenCounts.set(slug, count + 1)
    anchors.add(count === 0 ? slug : `${slug}-${count}`)
  }
  return anchors
}

const manifestArgument = process.argv[2]
if (!manifestArgument) {
  console.error('Usage: bun validate-guidance.ts MANIFEST.json')
  process.exit(2)
}
const manifestPath = resolve(manifestArgument)
let manifest: Manifest
try {
  manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
} catch (error) {
  console.error(`FAIL: unreadable manifest ${manifestArgument}: ${(error as Error).message}`)
  process.exit(1)
}

requireThat(manifest.schema_version === 2, 'schema_version must be 2')
for (const key of ['component', 'source', 'source_sha256', 'guide', 'use_cases', 'research_date'] as const) {
  requireThat(typeof manifest[key] === 'string' && manifest[key].length > 0, `missing string: ${key}`)
}

const MANIFEST_DIR = dirname(manifestPath)
const manifestRelative = (value: string): string => {
  requireThat(!value.startsWith('/') && !/^[a-z]:/i.test(value), `manifest paths must be relative to the manifest: ${value}`)
  return resolve(MANIFEST_DIR, value)
}
const paths = {
  source: manifestRelative(manifest.source ?? ''),
  guide: manifestRelative(manifest.guide ?? ''),
  useCases: manifestRelative(manifest.use_cases ?? ''),
}
requireThat(new Set(Object.values(paths)).size === 3, 'source, guide and use-case paths must differ')
for (const [kind, path] of Object.entries(paths)) requireThat(existsSync(path), `missing ${kind}: ${path}`)
if (errors.length > 0) finish()

const sourceBytes = readFileSync(paths.source)
const sourceHash = createHash('sha256').update(sourceBytes).digest('hex')
requireThat(manifest.source_sha256 === sourceHash, `source hash mismatch (manifest ${manifest.source_sha256}, actual ${sourceHash}); research changed or hash was never pinned`)

const texts = {
  source: sourceBytes.toString('utf8'),
  guide: readFileSync(paths.guide, 'utf8'),
  useCases: readFileSync(paths.useCases, 'utf8'),
}
/** Inline documents keep frontmatter; budgets and structure apply to the body. */
const body = (text: string): string => text.replace(/^---\n[\s\S]*?\n---\n?/, '')
const guideBody = body(texts.guide)

const criteria = new Set([...texts.source.matchAll(/^\|\s*(B\d+)\s*\|/gm)].map(match => match[1]))
requireThat(criteria.size > 0, 'research has no B-ID rubric rows')

const decisionPoints = Array.isArray(manifest.decision_points) ? manifest.decision_points : []
const cases = Array.isArray(manifest.cases) ? manifest.cases : []
const supplementalChecks = Array.isArray(manifest.supplemental_checks) ? manifest.supplemental_checks : []
requireThat(decisionPoints.length > 0, 'no decision points')
requireThat(cases.length >= 5 && cases.length <= 8, `expected 5–8 use cases, found ${cases.length}`)

function checkLink(link: string, origin: string, sourceHeadingOnly = false): void {
  if (/^[a-z][a-z0-9+.-]*:/i.test(link)) {
    requireThat(!sourceHeadingOnly, `evidence must cite the research document: ${link}`)
    return
  }
  const [pathPart, anchor] = link.split('#', 2)
  const destination = pathPart ? resolve(dirname(origin), decodeURI(pathPart)) : origin
  if (!existsSync(destination)) {
    errors.push(`broken local link in ${relative(MANIFEST_DIR, origin)}: ${link}`)
    return
  }
  if (sourceHeadingOnly) requireThat(destination === paths.source && Boolean(anchor), `evidence must target a research heading: ${link}`)
  if (anchor && !destination.endsWith('.json')) {
    requireThat(headingAnchors(readFileSync(destination, 'utf8')).has(anchor), `broken heading link in ${relative(MANIFEST_DIR, origin)}: ${link}`)
  }
}

const seenIds = new Set<string>()
const decisionIds = new Set<string>()
for (const point of decisionPoints) {
  const id = String(point.id ?? '')
  requireThat(/^D\d+$/.test(id), `invalid decision ID: ${id}`)
  requireThat(!seenIds.has(id), `duplicate ID: ${id}`)
  seenIds.add(id)
  decisionIds.add(id)
  requireThat(typeof point.question === 'string' && point.question.trim().endsWith('?'), `${id}: question must be phrased as a question`)
  requireThat(Boolean(point.why), `${id}: missing why`)
  const options = Array.isArray(point.options) ? point.options : []
  requireThat(options.length >= 2, `${id}: needs at least two options`)
  for (const option of options) requireThat(Boolean(option?.option && option?.consequence), `${id}: each option needs option and consequence`)
  requireThat(AUTHORITIES.has(point.authority), `${id}: invalid authority ${point.authority}`)
  requireThat(Array.isArray(point.evidence) && point.evidence.length > 0, `${id}: missing evidence`)
  for (const link of point.evidence ?? []) checkLink(link, manifestPath, true)
  for (const criterion of point.criteria ?? []) requireThat(criteria.has(criterion), `${id}: unknown criterion ${criterion}`)
  requireThat(new RegExp(`^###\\s+${id}\\s+\\S`, 'm').test(guideBody), `${id}: guide lacks a "### ${id} …" decision heading`)
}

const coveredCriteria = new Set<string>()
for (const [prefix, entries] of [['UC', cases], ['S', supplementalChecks]] as const) {
  for (const entry of entries) {
    const id = String(entry.id ?? '')
    requireThat(new RegExp(`^${prefix}\\d+$`).test(id), `invalid ${prefix} ID: ${id}`)
    requireThat(!seenIds.has(id), `duplicate ID: ${id}`)
    seenIds.add(id)
    requireThat(Boolean(entry.title), `${id}: missing title`)
    requireThat(Array.isArray(entry.criteria) && entry.criteria.length > 0, `${id}: missing rubric mapping`)
    for (const criterion of entry.criteria ?? []) coveredCriteria.add(criterion)
    if (prefix === 'UC') {
      requireThat(Boolean(entry.applies_when), `${id}: missing applies_when`)
      const linked = entry.decisions ?? []
      requireThat(linked.length > 0 && linked.every(decision => decisionIds.has(decision)), `${id}: invalid decision mapping`)
    }
  }
}
const missingCriteria = [...criteria].filter(criterion => !coveredCriteria.has(criterion))
const unknownCriteria = [...coveredCriteria].filter(criterion => !criteria.has(criterion))
requireThat(missingCriteria.length === 0 && unknownCriteria.length === 0, `rubric coverage mismatch: missing=[${missingCriteria}] unknown=[${unknownCriteria}]`)

const manifestCaseIds = new Set([...cases, ...supplementalChecks].map(entry => entry.id))
const documentCaseIds = new Set([...texts.useCases.matchAll(/^## ((?:UC|S)\d+)\s/gm)].map(match => match[1]))
requireThat(
  manifestCaseIds.size === documentCaseIds.size && [...manifestCaseIds].every(id => documentCaseIds.has(id)),
  `use-case headings [${[...documentCaseIds]}] differ from manifest IDs [${[...manifestCaseIds]}]`,
)

for (const [path, text] of [[paths.guide, guideBody], [paths.useCases, texts.useCases]] as const) {
  for (const match of text.matchAll(/\[[^\]\n]+\]\(([^)\s]+)\)/g)) checkLink(match[1], path)
}

const guideWords = wordCount(guideBody)
const caseWords = wordCount(texts.useCases)
requireThat(guideWords >= GUIDE_WORDS.min && guideWords <= GUIDE_WORDS.max, `guide is ${guideWords} words; expected ${GUIDE_WORDS.min}–${GUIDE_WORDS.max}`)
requireThat(caseWords <= CASE_WORDS_MAX, `use cases are ${caseWords} words; ceiling ${CASE_WORDS_MAX}`)
requireThat(/pending|unexecuted|not executed/i.test(texts.useCases), 'use cases must state execution status')
requireThat(!/^## Reader check\b/m.test(guideBody), 'guide still contains the "Reader check" section; the repair stage did not finish')
requireThat(texts.useCases.includes(paths.guide.split('/').pop()!), 'use cases do not link to the guide')
requireThat(guideBody.includes(paths.useCases.split('/').pop()!), 'guide does not link to the use cases')
requireThat(/^##\s+Recording your decisions\b/m.test(guideBody), 'guide lacks a "Recording your decisions" checklist')
requireThat(guideBody.includes(paths.source.split('/').pop()!), 'guide does not link to the research')

finish({
  words: { source: wordCount(body(texts.source)), guide: guideWords, use_cases: caseWords },
  criteria: criteria.size,
  decision_points: decisionPoints.length,
  cases: cases.length,
  supplemental_checks: supplementalChecks.length,
})

function finish(summary?: object): never {
  if (errors.length > 0) {
    console.error(errors.map(error => `FAIL: ${error}`).join('\n'))
    process.exit(1)
  }
  console.log('PASS: source unchanged, decision points, rubric coverage, links and budgets')
  console.log(JSON.stringify(summary, null, 2))
  process.exit(0)
}
