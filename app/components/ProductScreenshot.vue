<template>
  <img
    v-if="src"
    :src="src"
    :alt="alt"
    loading="lazy"
    decoding="async"
    class="w-full rounded-2xl border border-gray-200 shadow-sm dark:border-gray-700"
  >
  <div
    v-else
    role="img"
    :aria-label="`${$t('common.imagePlaceholder')}: ${alt}`"
    class="flex aspect-16/10 w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center sm:p-10 dark:border-gray-700 dark:bg-gray-900"
  >
    <!--
      Placeholder until a real screenshot exists. It is exposed as one image whose
      accessible name is the description, so a screen reader hears what will be
      shown rather than an empty box. The visible text says the same thing.

      Keep comments inside the elements: one between the v-if and v-else roots
      turns the component into a fragment in development, and the classes a
      parent passes in then hydrate differently from how they were rendered.
    -->
    <Icon
      name="mdi:image-outline"
      class="size-8 text-gray-400 dark:text-gray-500"
      aria-hidden="true"
    />
    <p
      class="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400"
      aria-hidden="true"
    >
      {{ $t('common.imagePlaceholder') }}
    </p>
    <p class="max-w-md text-sm leading-relaxed text-gray-600 dark:text-gray-300" aria-hidden="true">
      {{ alt }}
    </p>
  </div>
</template>

<script setup>
/**
 * ProductScreenshot — a product screenshot, or a described placeholder until one
 * exists.
 *
 * Pass the catalogue's `screenshot` object straight through. While `src` is
 * `null` this renders a dashed box with the description written in it, so the
 * layout is final and anyone producing the image knows exactly what to capture.
 * Setting `screenshot` in `app/data/products.js` to a path under `public/` swaps
 * in the real image, and the description becomes its alt text.
 *
 * @example
 * <ProductScreenshot v-bind="product.screenshot" />
 */
defineProps({
  /**
   * Image path, or `null` for the placeholder.
   * @type {string|null}
   */
  src: { type: String, default: null },
  /**
   * What the image shows. Visible text on the placeholder, alt text on the image.
   * @type {string}
   */
  alt: { type: String, required: true },
})
</script>
