<template>
  <button
    type="button"
    class="absolute right-2 top-2 z-10 inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white/80 px-2.5 py-1.5 text-xs font-medium text-gray-600 backdrop-blur transition-colors hover:bg-white hover:text-gray-900 dark:border-gray-700 dark:bg-gray-800/80 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-gray-100"
    @click="copy"
  >
    <Icon
      :name="copied ? 'mdi:check' : 'mdi:content-copy'"
      class="size-3.5"
      :class="copied ? 'text-success-600 dark:text-success-400' : ''"
      aria-hidden="true"
    />
    {{ copied ? $t('ui.copied') : $t('ui.copy') }}
  </button>
</template>

<script setup>
/**
 * CodeCopyButton — the "Copy" button pinned to the top-right corner of a code
 * block in the UI manual. Confirms with a tick for a moment after copying.
 *
 * Place it inside a `relative` container.
 *
 * @example
 * <div class="relative"><CodeCopyButton :code="snippet" /><pre>…</pre></div>
 */
import { ref } from 'vue'

const props = defineProps({
  /**
   * Text written to the clipboard.
   * @type {string}
   */
  code: { type: String, required: true },
})

const copied = ref(false)

async function copy() {
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 1600)
  } catch {
    // Clipboard can be unavailable (insecure context, denied permission).
    // Silently no-op rather than throwing in a docs snippet.
  }
}
</script>
