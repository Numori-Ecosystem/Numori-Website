<template>
  <div class="rounded-2xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
    <!-- ─── Live render ───────────────────────────────────────────
      The example's template string is compiled at runtime (see nuxt.config
      `vue.runtimeCompiler`) so the demo and the source below can never drift:
      they are literally the same string. Interactive examples bind to the
      reactive `state` object provided here, since the string carries no
      <script> of its own.

      This region is deliberately not clipped: overlays such as UiTooltip and
      UiDropdown position themselves absolutely relative to their trigger, so a
      clipped card would cut them off. Letting it overflow lets them show in full.
    -->
    <div
      class="flex min-h-28 flex-wrap items-center gap-4 rounded-t-2xl bg-gray-50 p-6 dark:bg-gray-950/40"
      :class="center ? 'justify-center' : ''"
    >
      <p v-if="failed" class="text-sm text-gray-400 dark:text-gray-500">
        {{ $t('ui.previewUnavailable') }}
      </p>
      <component :is="demo" v-else />
    </div>

    <!-- ─── Source ────────────────────────────────────────────────── -->
    <div
      class="code-source relative overflow-hidden rounded-b-2xl border-t border-gray-200 dark:border-gray-800"
    >
      <CodeCopyButton :code="code" />

      <!-- Highlighted markup, produced by Shiki at prerender time. The plain
           <pre> is the fallback when highlighting is unavailable. The v-html is
           Shiki output from our own static catalogue strings, never user input. -->
      <!-- eslint-disable-next-line vue/no-v-html -->
      <div v-if="highlighted" v-html="highlighted" />
      <pre
        v-else
        class="overflow-x-auto p-4 pr-24 text-[13px] leading-relaxed text-gray-800 dark:text-gray-200"
      ><code>{{ code }}</code></pre>
    </div>
  </div>
</template>

<script setup>
import { computed, onErrorCaptured, ref } from 'vue'
import { components as baseComponents } from 'numori-ui/src/components/index.js'

/**
 * CodePreview — a live component demo paired with its exact, syntax-highlighted
 * source.
 *
 * The `code` prop is a template-only string from the Numori UI catalogue
 * (`app/data/ui-components.js`). It is compiled on the fly and rendered above
 * the source, so the running example is guaranteed to match the snippet a reader
 * copies. Every `Ui*` tag in it resolves to a component registered on the demo
 * below, and any state it needs lives on the reactive `state` object created per
 * demo.
 *
 * @example
 * <CodePreview :code="example.code" />
 */

/**
 * Every Numori UI component, keyed by its prefixed tag name (`UiButton`, …).
 *
 * Imported from the library's own source barrel — the exact modules the Nuxt
 * module auto-imports — rather than the `numori-ui` dist entry. That identity
 * matters: `UiIcon` reads its host icon component from an injection key, and the
 * module provides that key from source, so importing the source components lets
 * the icons in a demo delegate to `@nuxt/icon` just as they do everywhere else.
 *
 * These are handed to each compiled demo as its local `components`, because the
 * demo template is compiled at runtime and Nuxt's build-time auto-imports do not
 * exist for it — without this, every `<Ui…>` tag would resolve to nothing.
 */
const UI_COMPONENTS = Object.fromEntries(
  Object.entries(baseComponents).map(([base, component]) => [`Ui${base}`, component]),
)

const props = defineProps({
  /**
   * Template markup to compile and display. Tags must be globally registered
   * components; interactive bindings use the provided reactive `state`.
   * @type {string}
   */
  code: { type: String, required: true },

  /**
   * Centre the rendered demo horizontally.
   * @type {boolean}
   */
  center: { type: Boolean, default: false },
})

const failed = ref(false)

/**
 * The demo component, defined per instance from the `code` prop. `data()` gives
 * each preview its own reactive `state` bag; reading an unset key returns
 * undefined (fine in a template), and writing through v-model defines it.
 */
const demo = computed(() => ({
  components: UI_COMPONENTS,
  data() {
    return { state: {} }
  },
  template: props.code,
}))

// Contain a bad example to its own card rather than letting a compile or render
// error blank the whole page.
onErrorCaptured(() => {
  failed.value = true
  return false
})

/**
 * Syntax-highlighted source, produced by Shiki at prerender time (see
 * `useHighlightedCode`).
 */
const { data: highlighted } = await useHighlightedCode(props.code, 'vue-html')
</script>
