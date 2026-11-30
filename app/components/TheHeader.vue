<template>
  <!--
    Not sticky itself — the layout pins this and TheStatusBanner together as one
    block, so the two cannot both claim `top-0` and overlap.
  -->
  <header
    class="relative border-b bg-white/85 backdrop-blur-md transition-[border-color,box-shadow,background-color] duration-300 dark:bg-gray-925/85"
    :class="
      scrolled
        ? 'border-gray-200 shadow-sm dark:border-gray-800'
        : 'border-transparent shadow-none dark:border-transparent'
    "
  >
    <div class="container-page flex h-16 items-center gap-4">
      <NuxtLink
        :to="localePath('/')"
        class="group rounded-lg"
        :aria-label="`${$t('site.name')} — ${$t('nav.home')}`"
      >
        <BrandWordmark
          class="transition-transform duration-300 group-hover:scale-[1.03] group-active:scale-100"
        />
      </NuxtLink>

      <!-- Desktop navigation -->
      <nav :aria-label="$t('nav.primary')" class="ml-auto hidden lg:block">
        <ul class="flex items-center gap-1">
          <li v-for="item in primary" :key="item.key">
            <!--
              Products opens a panel listing every product, so any one of them is a
              single click from anywhere on the site. It is a disclosure (a button
              with aria-expanded and a region of plain links), not an ARIA menu:
              these are links to pages, and menu semantics would take away the
              Tab key that people expect to move between them.
            -->
            <div
              v-if="item.key === 'products'"
              ref="productsMenuRef"
              @focusout="onProductsFocusOut"
            >
              <button
                ref="productsButtonRef"
                type="button"
                :aria-expanded="String(productsOpen)"
                aria-controls="products-menu"
                class="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
                :class="
                  item.current || productsOpen
                    ? 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-50'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-gray-50'
                "
                @click="productsOpen = !productsOpen"
              >
                {{ item.label }}
                <Icon
                  name="mdi:chevron-down"
                  class="size-4 transition-transform duration-200"
                  :class="productsOpen && 'rotate-180'"
                  aria-hidden="true"
                />
              </button>

              <Transition name="disclosure">
                <div
                  v-show="productsOpen"
                  id="products-menu"
                  class="absolute inset-x-0 top-full border-b border-gray-200 bg-white shadow-lg dark:border-gray-800 dark:bg-gray-925"
                >
                  <div class="container-page grid grid-cols-[1.1fr_1.5fr_1fr] gap-8 py-8">
                    <div>
                      <p :id="menuIds.today" class="menu-heading">
                        {{ $t('nav.menu.useToday') }}
                      </p>
                      <ul :aria-labelledby="menuIds.today" class="mt-3 flex flex-col gap-1">
                        <li v-for="product in usable" :key="product.slug">
                          <NuxtLink
                            :to="product.to"
                            class="flex items-start gap-3 rounded-xl p-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
                          >
                            <ProductMark :icon="product.icon" :accent="product.accent" size="sm" />
                            <span class="min-w-0">
                              <span class="block text-sm font-semibold text-gray-900 dark:text-gray-50">
                                {{ product.name }}
                              </span>
                              <span class="block text-sm text-gray-600 dark:text-gray-400">
                                {{ product.tagline }}
                              </span>
                            </span>
                          </NuxtLink>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <p :id="menuIds.next" class="menu-heading">
                        {{ $t('nav.menu.comingNext') }}
                      </p>
                      <ul :aria-labelledby="menuIds.next" class="mt-3 grid grid-cols-2 gap-x-4 gap-y-0.5">
                        <li v-for="product in upcoming" :key="product.slug">
                          <NuxtLink :to="product.to" class="menu-link">
                            <Icon
                              :name="product.icon"
                              class="size-4 shrink-0"
                              :class="accentStyles(product.accent).text"
                              aria-hidden="true"
                            />
                            {{ product.name }}
                          </NuxtLink>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <p :id="menuIds.developers" class="menu-heading">
                        {{ $t('nav.menu.forDevelopers') }}
                      </p>
                      <ul :aria-labelledby="menuIds.developers" class="mt-3 flex flex-col gap-0.5">
                        <li v-for="product in forDevelopers" :key="product.slug">
                          <NuxtLink :to="product.to" class="menu-link">
                            <Icon
                              :name="product.icon"
                              class="size-4 shrink-0"
                              :class="accentStyles(product.accent).text"
                              aria-hidden="true"
                            />
                            {{ product.name }}
                          </NuxtLink>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div class="border-t border-gray-200 dark:border-gray-800">
                    <div class="container-page py-3">
                      <ButtonLink :to="item.to" variant="text" size="sm">
                        {{ $t('nav.menu.all') }}
                        <Icon name="mdi:arrow-right" class="ml-1 size-4" aria-hidden="true" />
                      </ButtonLink>
                    </div>
                  </div>
                </div>
              </Transition>
            </div>

            <NuxtLink
              v-else
              :to="item.to"
              :aria-current="item.current ? 'page' : undefined"
              class="block rounded-lg px-3 py-2 text-sm font-medium transition-colors"
              :class="
                item.current
                  ? 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-50'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-gray-50'
              "
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="ml-auto flex items-center gap-2 lg:ml-0">
        <!--
          Donate sits with the actions rather than in the nav list: it is something
          to do, not somewhere to go, and an accent button is far more visible than
          a sixth link would be.
        -->
        <ButtonLink
          :to="donate.to"
          class="hidden lg:inline-flex"
          variant="outline"
          size="sm"
          :aria-current="donate.current ? 'page' : undefined"
        >
          <Icon name="mdi:heart-outline" class="mr-1.5 size-4" aria-hidden="true" />
          {{ donate.label }}
        </ButtonLink>

        <LocaleSwitcher class="hidden sm:block" />
        <ClientOnly>
          <UiThemeToggle :is-dark="isDark" :label="themeLabel" @toggle="toggleTheme" />
          <template #fallback>
            <!--
              The stored theme is only known on the client, so the server cannot
              pick an icon without risking a hydration mismatch. Reserve the space.
            -->
            <div class="size-9" aria-hidden="true" />
          </template>
        </ClientOnly>

        <UiButton
          ref="toggleRef"
          class="lg:hidden"
          variant="ghost"
          color="gray"
          icon-only
          :aria-label="open ? $t('nav.closeMenu') : $t('nav.openMenu')"
          :aria-expanded="String(open)"
          aria-controls="mobile-menu"
          @click="open = !open"
        >
          <Icon :name="open ? 'mdi:close' : 'mdi:menu'" class="size-5" />
        </UiButton>
      </div>
    </div>

    <!--
      Mobile menu. Rendered as a disclosure rather than a modal dialog: it is a
      list of links inside the page flow, so it needs aria-expanded and
      aria-controls, not a focus trap.

      Wrapped in Transition with v-show rather than v-if so the panel stays in the
      DOM and `aria-controls` always points at a real element.
    -->
    <Transition name="disclosure">
      <div
        v-show="open"
        id="mobile-menu"
        class="border-t border-gray-200 bg-white lg:hidden dark:border-gray-800 dark:bg-gray-925"
      >
        <nav :aria-label="$t('nav.primary')" class="container-page py-4">
          <ul class="flex flex-col gap-1">
            <li v-for="item in primary" :key="item.key">
              <NuxtLink
                :to="item.to"
                :aria-current="item.current ? 'page' : undefined"
                class="block rounded-lg px-3 py-2.5 text-base font-medium transition-colors duration-200"
                :class="
                  item.current
                    ? 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-50'
                    : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
                "
              >
                {{ item.label }}
              </NuxtLink>

              <ul
                v-if="item.key === 'products'"
                :aria-label="$t('nav.menu.useToday')"
                class="mt-1 mb-2 flex flex-col gap-1 border-l border-gray-200 pl-3 ml-3 dark:border-gray-800"
              >
                <li v-for="product in usable" :key="product.slug">
                  <NuxtLink
                    :to="product.to"
                    class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                  >
                    <Icon
                      :name="product.icon"
                      class="size-4 shrink-0"
                      :class="accentStyles(product.accent).text"
                      aria-hidden="true"
                    />
                    {{ product.name }}
                  </NuxtLink>
                </li>
              </ul>
            </li>
          </ul>

          <div class="mt-4 border-t border-gray-200 pt-4 dark:border-gray-800">
            <ButtonLink
              :to="donate.to"
              block
              variant="outline"
              :aria-current="donate.current ? 'page' : undefined"
            >
              <Icon name="mdi:heart-outline" class="mr-1.5 size-4" aria-hidden="true" />
              {{ donate.label }}
            </ButtonLink>
          </div>

          <div class="mt-4 sm:hidden">
            <LocaleSwitcher />
          </div>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<script setup>
/**
 * TheHeader — sticky site header with the primary navigation.
 *
 * On desktop, "Products" opens a full-width panel listing every product, grouped
 * as apps you can use today, apps coming next, and developer pieces. It closes on
 * Escape (returning focus to its button), on a click outside, when focus leaves
 * it, and on navigation. On mobile the apps you can use today are listed under
 * "Products" in the menu.
 *
 * The mobile menu is a disclosure: the toggle owns `aria-expanded` and
 * `aria-controls`, and the panel is a plain region of links. Escape closes it and
 * returns focus to the toggle, because a keyboard user who dismisses a panel
 * should not be dropped at the top of the document.
 *
 * `v-show` rather than `v-if` keeps the panel in the DOM so `aria-controls`
 * always points at a real element.
 *
 * @example
 * <TheHeader />
 */
import { accentStyles } from '~/utils/accents'

const localePath = useLocalePath()
const route = useRoute()
const { primary, donate } = useNavigation()
const { usable, upcoming, forDevelopers } = useProducts()

// Theme toggle wiring. UiThemeToggle is stateless — it takes the current state
// and emits `toggle` — so the colour-mode plumbing lives here. @nuxtjs/color-mode
// (classSuffix '') reflects the choice as the `dark` class numori-ui keys to.
const colorMode = useColorMode()
const { t } = useI18n()
const isDark = computed(() => colorMode.value === 'dark')
const themeLabel = computed(() => (isDark.value ? t('theme.toLight') : t('theme.toDark')))
const toggleTheme = () => {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}

const open = ref(false)
const toggleRef = ref(null)

/** Desktop products panel. */
const productsOpen = ref(false)
const productsMenuRef = ref(null)
const productsButtonRef = ref(null)
const menuIds = { today: useId(), next: useId(), developers: useId() }

/**
 * `v-for` collects template refs into an array, and only the products item sets
 * one, so the wrapper is the first entry.
 */
const productsMenuEl = () => [productsMenuRef.value].flat()[0]
const productsButtonEl = () => [productsButtonRef.value].flat()[0]

/** Tabbing out of the panel closes it, so it never hangs open over the page. */
const onProductsFocusOut = (event) => {
  if (event.relatedTarget && !productsMenuEl()?.contains(event.relatedTarget)) {
    productsOpen.value = false
  }
}

/**
 * The header starts flush with the hero and grows a border and shadow once the
 * page moves, so it reads as part of the hero at rest and as a bar over content
 * once you scroll.
 */
const scrolled = ref(false)

if (import.meta.client) {
  useEventListener(
    window,
    'scroll',
    () => {
      scrolled.value = window.scrollY > 8
    },
    { passive: true },
  )
}

/** Close on navigation — the panel stays mounted, so it will not close itself. */
watch(() => route.fullPath, () => {
  open.value = false
  productsOpen.value = false
})

const closeAndRestoreFocus = () => {
  if (!open.value) return
  open.value = false
  // UiButton is a component, so reach through to its root element.
  toggleRef.value?.$el?.focus?.()
}

// Registered during setup (not in onMounted) so the listener is bound to this
// component's effect scope and torn down with it. Guarded because `document`
// does not exist while rendering on the server.
if (import.meta.client) {
  useEventListener(document, 'keydown', (event) => {
    if (event.key !== 'Escape') return
    if (productsOpen.value) {
      productsOpen.value = false
      productsButtonEl()?.focus()
      return
    }
    closeAndRestoreFocus()
  })

  // A click anywhere outside the products panel closes it.
  useEventListener(document, 'pointerdown', (event) => {
    if (productsOpen.value && !productsMenuEl()?.contains(event.target)) {
      productsOpen.value = false
    }
  })
}
</script>
