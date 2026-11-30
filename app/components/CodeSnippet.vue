<template>
  <div class="rounded-2xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
    <div
      v-if="label"
      class="rounded-t-2xl border-b border-gray-200 bg-gray-50 px-4 py-2 text-xs font-medium text-gray-500 dark:border-gray-800 dark:bg-gray-950/40 dark:text-gray-400"
    >
      {{ label }}
    </div>
    <div class="code-source relative overflow-hidden" :class="label ? 'rounded-b-2xl' : 'rounded-2xl'">
      <CodeCopyButton :code="code" />
      <!-- Shiki output from our own static strings, never user input. The plain
           <pre> is the fallback when highlighting is unavailable. -->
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
/**
 * CodeSnippet — a static, syntax-highlighted, copyable code block for the UI
 * manual's prose: install commands, config files, imports.
 *
 * The site's counterpart to `UiCodeBlock`, which renders plain text. It uses the
 * same Shiki highlighting and styling as the source half of `CodePreview`, so
 * every code block in the manual looks the same.
 *
 * @example
 * <CodeSnippet :code="config" lang="ts" label="nuxt.config.ts" />
 */
const props = defineProps({
  /**
   * The snippet text.
   * @type {string}
   */
  code: { type: String, required: true },
  /**
   * Shiki language id, e.g. 'ts', 'js', 'css', 'bash'.
   * @type {string}
   */
  lang: { type: String, required: true },
  /**
   * Optional filename or caption shown above the block.
   * @type {string}
   */
  label: { type: String, default: '' },
})

const { data: highlighted } = await useHighlightedCode(props.code, props.lang)
</script>
