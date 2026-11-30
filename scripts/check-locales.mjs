/**
 * Verifies that every locale file parses and that all locales define exactly the
 * same set of keys. Run with `npm run check:locales`.
 *
 * A missing key does not fail the Nuxt build — vue-i18n just renders the raw key
 * path — so this check is the only thing standing between a typo and shipping
 * "products.notes.perks.3.title" as visible copy.
 */
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const LOCALES_DIR = new URL('../i18n/locales/', import.meta.url).pathname
const REFERENCE = 'en-GB.json'

/** Flattens nested message objects into dotted key paths. */
const flatten = (value, prefix = '') =>
  Object.entries(value).flatMap(([key, child]) =>
    child && typeof child === 'object' && !Array.isArray(child)
      ? flatten(child, `${prefix}${key}.`)
      : [`${prefix}${key}`],
  )

const files = readdirSync(LOCALES_DIR).filter((name) => name.endsWith('.json'))
const parsed = new Map()

for (const file of files) {
  try {
    parsed.set(file, JSON.parse(readFileSync(join(LOCALES_DIR, file), 'utf8')))
  } catch (error) {
    console.error(`✗ ${file} is not valid JSON: ${error.message}`)
    process.exit(1)
  }
}

const reference = flatten(parsed.get(REFERENCE))
let failed = false

for (const [file, messages] of parsed) {
  const keys = flatten(messages)
  const missing = reference.filter((key) => !keys.includes(key))
  const extra = keys.filter((key) => !reference.includes(key))

  if (missing.length || extra.length) {
    failed = true
    console.error(`✗ ${file}`)
    if (missing.length) console.error(`  missing ${missing.length}: ${missing.join(', ')}`)
    if (extra.length) console.error(`  unknown ${extra.length}: ${extra.join(', ')}`)
  } else {
    console.warn(`✓ ${file} — ${keys.length} keys`)
  }
}

/*
 * The UI manual's component prose is translated in i18n/ui-catalogue/<locale>.json
 * rather than in the message files (see app/composables/useUiDocs.js). A gap there
 * silently falls back to English, so check every translation against the
 * catalogue: each category and component, every prop, event and slot by name,
 * and the number of examples (they are matched by position).
 */
const CATALOGUE_DIR = new URL('../i18n/ui-catalogue/', import.meta.url).pathname
const { UI_COMPONENT_CATEGORIES, uiComponents } = await import('../app/data/ui-components.js')

/** Keys missing from, and unknown to, a translated map. */
const compareKeys = (expected, actual = {}) => ({
  missing: expected.filter((key) => !actual[key]),
  extra: Object.keys(actual).filter((key) => !expected.includes(key)),
})

for (const file of readdirSync(CATALOGUE_DIR).filter((name) => name.endsWith('.json'))) {
  let translation
  try {
    translation = JSON.parse(readFileSync(join(CATALOGUE_DIR, file), 'utf8'))
  } catch (error) {
    console.error(`✗ ui-catalogue/${file} is not valid JSON: ${error.message}`)
    process.exit(1)
  }
  const problems = []
  const report = (where, { missing, extra }) => {
    if (missing.length) problems.push(`${where}: missing ${missing.join(', ')}`)
    if (extra.length) problems.push(`${where}: unknown ${extra.join(', ')}`)
  }
  report(
    'categories',
    compareKeys(
      UI_COMPONENT_CATEGORIES.map((category) => category.key),
      translation.categories,
    ),
  )
  report(
    'components',
    compareKeys(
      uiComponents.map((component) => component.slug),
      translation.components,
    ),
  )
  for (const component of uiComponents) {
    const entry = translation.components?.[component.slug]
    if (!entry) continue
    for (const field of ['summary', 'description']) {
      if (!entry[field]) problems.push(`${component.slug}: missing ${field}`)
    }
    for (const list of ['props', 'events', 'slots']) {
      report(
        `${component.slug}.${list}`,
        compareKeys(
          component[list].map((item) => item.name),
          entry[list],
        ),
      )
    }
    if (entry.examples?.length !== component.examples.length) {
      problems.push(
        `${component.slug}.examples: ${entry.examples?.length ?? 0} translated, ${component.examples.length} in the catalogue`,
      )
    }
  }
  if (problems.length) {
    failed = true
    console.error(`✗ ui-catalogue/${file}`)
    for (const problem of problems) console.error(`  ${problem}`)
  } else {
    console.warn(`✓ ui-catalogue/${file} — ${uiComponents.length} components`)
  }
}

if (failed) process.exit(1)
console.warn(`\nAll ${parsed.size} locales agree on ${reference.length} keys.`)
