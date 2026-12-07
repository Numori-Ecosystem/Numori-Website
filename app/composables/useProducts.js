import {
  STATUSES,
  USABLE_STATUSES,
  products as catalogue,
  findProduct,
  repoUrl,
} from '~/data/products'

/**
 * Joins the language-independent product catalogue to the active locale's copy.
 *
 * `app/data/products.js` holds the facts; `i18n/locales/*.json` holds the words.
 * This composable is the only place the two are stitched together, so a page
 * never has to know the shape of a translation key.
 *
 * @example
 * const { usable, upcoming, decorate, perksOf } = useProducts()
 */
export const useProducts = () => {
  const { t, te } = useI18n()
  const localePath = useLocalePath()

  /**
   * Adds the translated strings and resolved links to a raw catalogue entry.
   *
   * @param {object} product Entry from the product catalogue.
   * @returns {object} The entry plus `tagline`, `summary`, `to`, `repoUrl`, `statusLabel`,
   *   `statusHint` and, for products that have one, `screenshot` as `{ src, alt }`.
   */
  const decorate = (product) => ({
    ...product,
    tagline: t(`products.${product.slug}.tagline`),
    summary: t(`products.${product.slug}.summary`),
    statusLabel: t(`status.${product.status}`),
    // What the status means for this product. The generic hints are written for
    // apps ("exports work"), which reads oddly on a library or a sync service, so
    // a product may override its hint with `products.<slug>.statusHint`, and a
    // product in development its placeholder notice with
    // `products.<slug>.placeholderBody` (built, but not installable yet).
    placeholderTitle: te(`products.${product.slug}.placeholderTitle`)
      ? t(`products.${product.slug}.placeholderTitle`)
      : null,
    placeholderBody: te(`products.${product.slug}.placeholderBody`)
      ? t(`products.${product.slug}.placeholderBody`)
      : null,
    statusHint: te(`products.${product.slug}.statusHint`)
      ? t(`products.${product.slug}.statusHint`)
      : t(`status.${product.status}Hint`),
    accessLabel: t(`access.${product.access}`),
    categoryLabel: t(`categories.${product.category}.short`),
    to: localePath(`/products/${product.slug}`),
    // `repo` stays the repository *name* (e.g. 'Numori-Notes'); the full URL is
    // a separate field so both are available without one shadowing the other.
    repoUrl: repoUrl(product),
    // `src: null` is a placeholder; ProductScreenshot shows the description in
    // its place. The same text becomes the alt text once a real image exists.
    screenshot:
      product.screenshot === undefined
        ? undefined
        : { src: product.screenshot, alt: t(`products.${product.slug}.screenshot`) },
  })

  /**
   * The perk list for a product, resolved from `products.<slug>.perks.<n>`.
   *
   * The count lives on the catalogue entry rather than being discovered from the
   * messages, because vue-i18n resolves a missing key to the key itself instead
   * of throwing — iterating blindly would render key paths as copy.
   *
   * @param {object} product Entry from the product catalogue.
   * @returns {{ title: string, body: string }[]}
   */
  const perksOf = (product) =>
    Array.from({ length: product.perks }, (_, index) => {
      const base = `products.${product.slug}.perks.${index + 1}`
      return { title: t(`${base}.title`), body: t(`${base}.body`) }
    })

  /** Every product, in catalogue order, with translations applied. */
  const all = computed(() => catalogue.map(decorate))

  /** Sorts most advanced first; `sort` is stable, so ties keep catalogue order. */
  const rank = (product) => STATUSES.indexOf(product.status)
  const byProgress = (a, b) => rank(a) - rank(b)

  const isUsable = (product) => USABLE_STATUSES.includes(product.status)
  const apps = computed(() => all.value.filter((product) => product.category === 'apps'))

  /** Apps someone can use today. These lead the home page, the index and the menu. */
  const usable = computed(() => apps.value.filter(isUsable).sort(byProgress))

  /** Apps still being built or not started, most advanced first. */
  const upcoming = computed(() =>
    apps.value.filter((product) => !isUsable(product)).sort(byProgress),
  )

  /**
   * Platform services and developer building blocks, kept apart from the apps so
   * someone looking for a notes app does not have to read past a CRDT server.
   */
  const forDevelopers = computed(() =>
    all.value.filter((product) => product.category !== 'apps').sort(byProgress),
  )

  /**
   * Look a product up by slug and decorate it.
   *
   * @param {string} slug
   * @returns {object|null} The decorated product, or null when the slug is unknown.
   */
  const find = (slug) => {
    const product = findProduct(slug)
    return product ? decorate(product) : null
  }

  /**
   * Other products worth showing alongside `slug`: same category first, then
   * whatever else is furthest along, capped at `limit`.
   *
   * @param {string} slug Product to exclude.
   * @param {number} [limit=3]
   */
  const related = (slug) => {
    const current = findProduct(slug)
    if (!current) return []

    const others = catalogue.filter((product) => product.slug !== slug)
    const sameCategory = others.filter((product) => product.category === current.category)
    const rest = others.filter((product) => product.category !== current.category)

    return [...sameCategory.sort(byProgress), ...rest.sort(byProgress)].slice(0, 3).map(decorate)
  }

  return {
    all,
    usable,
    upcoming,
    forDevelopers,
    total: catalogue.length,
    decorate,
    perksOf,
    find,
    related,
  }
}
