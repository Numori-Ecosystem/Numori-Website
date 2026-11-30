import {
  UI_COMPONENT_CATEGORIES,
  UI_REPO,
  findUiComponent,
  uiComponentsByCategory,
  uiComponentNeighbours,
} from '~/data/ui-components'
import { GITHUB_ORG } from '~/data/products'
import esES from '~~/i18n/ui-catalogue/es-ES.json'

/**
 * Translations of the catalogue's prose, per locale. The reference locale
 * (en-GB) is the catalogue itself and has no entry.
 *
 * Each file mirrors the catalogue: `categories` keyed by category key, and
 * `components` keyed by slug, with props, events and slots keyed by name and
 * examples matched by position. Anything missing falls back to the English
 * original, and `npm run check:locales` reports the gaps.
 *
 * These live in their own files rather than the vue-i18n messages because the
 * prose quotes code (`{ key, label }`, `@click`, `a | b`), which vue-i18n's
 * message syntax would try to interpret.
 */
const CATALOGUE_TRANSLATIONS = { 'es-ES': esES }

/** Replace each item's description with its translation, matched by name. */
const translateByName = (items, translations) =>
  items.map((item) => ({ ...item, description: translations?.[item.name] || item.description }))

/** A catalogue entry with its prose in the given locale. Code is never translated. */
const localiseComponent = (component, locale) => {
  const translation = CATALOGUE_TRANSLATIONS[locale]?.components?.[component.slug]
  if (!translation) return component
  return {
    ...component,
    summary: translation.summary || component.summary,
    description: translation.description || component.description,
    props: translateByName(component.props, translation.props),
    events: translateByName(component.events, translation.events),
    slots: translateByName(component.slots, translation.slots),
    examples: component.examples.map((example, index) => ({
      ...example,
      title: translation.examples?.[index]?.title || example.title,
      description: translation.examples?.[index]?.description || example.description,
    })),
  }
}

/** A catalogue category with its title and description in the given locale. */
const localiseCategory = (category, locale) => {
  const translation = CATALOGUE_TRANSLATIONS[locale]?.categories?.[category.key]
  return {
    ...category,
    title: translation?.title || category.title,
    description: translation?.description || category.description,
  }
}

/**
 * Navigation model for the Numori UI manual, shared by the sidebar, the
 * overview gallery and the component pages so they cannot describe different
 * structures.
 *
 * Component facts come from `app/data/ui-components.js`, written in English.
 * Their prose is translated from `i18n/ui-catalogue/<locale>.json` (see
 * `CATALOGUE_TRANSLATIONS` above); the section chrome is translated via the
 * `ui.*` locale keys. Example code is shared by every locale.
 */
export const useUiDocs = () => {
  const { t, locale } = useI18n()
  const localePath = useLocalePath()

  /** The manual's landing page — getting started plus the gallery. */
  const overviewPath = computed(() => localePath('/products/ui'))

  /** The flat components index. */
  const indexPath = computed(() => localePath('/products/ui/components'))

  /** Route for a single component's reference page. */
  const componentPath = (slug) => localePath(`/products/ui/components/${slug}`)

  /** Source repository for the library. */
  const repoUrl = `${GITHUB_ORG}/${UI_REPO}`

  /**
   * Getting-started entries. The sub-sections point at anchors on the overview
   * page, so they work as in-page jumps there and as cross-page links from a
   * component page.
   */
  const gettingStarted = computed(() => [
    { key: 'overview', label: t('ui.nav.overview'), to: overviewPath.value, exact: true },
    { key: 'install', label: t('ui.nav.install'), to: `${overviewPath.value}#install` },
    { key: 'styling', label: t('ui.nav.styling'), to: `${overviewPath.value}#styling` },
    { key: 'icons', label: t('ui.nav.icons'), to: `${overviewPath.value}#icons` },
    {
      key: 'treeShaking',
      label: t('ui.nav.treeShaking'),
      to: `${overviewPath.value}#tree-shaking`,
    },
  ])

  /** Components grouped by category, in the active locale, each decorated with its route. */
  const componentGroups = computed(() =>
    uiComponentsByCategory().map((group) => {
      const category = localiseCategory(group, locale.value)
      return {
        key: category.key,
        title: category.title,
        description: category.description,
        components: group.components.map((entry) => {
          const component = localiseComponent(entry, locale.value)
          return {
            slug: component.slug,
            base: component.base,
            name: component.name,
            icon: component.icon,
            summary: component.summary,
            to: componentPath(component.slug),
          }
        }),
      }
    }),
  )

  /** A single component's full reference entry in the active locale, or undefined. */
  const findComponent = (slug) => {
    const component = findUiComponent(slug)
    return component && localiseComponent(component, locale.value)
  }

  /** A category's display title in the active locale. */
  const categoryTitle = (key) => {
    const category = UI_COMPONENT_CATEGORIES.find((entry) => entry.key === key)
    return category ? localiseCategory(category, locale.value).title : key
  }

  /** Previous/next component for footer navigation on a component page. */
  const neighbours = (slug) => {
    const { prev, next } = uiComponentNeighbours(slug)
    const decorate = (component) =>
      component ? { ...component, to: componentPath(component.slug) } : null
    return { prev: decorate(prev), next: decorate(next) }
  }

  return {
    overviewPath,
    indexPath,
    componentPath,
    repoUrl,
    gettingStarted,
    componentGroups,
    findComponent,
    categoryTitle,
    neighbours,
  }
}
