<template>
  <NuxtLink
    :to="product.to"
    class="group card-interactive flex h-full items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 hover:border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:hover:border-gray-600"
  >
    <ProductMark :icon="product.icon" :accent="product.accent" size="sm" />

    <span class="min-w-0 flex-1">
      <span class="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <span class="font-semibold text-gray-900 dark:text-gray-50">{{ product.name }}</span>
        <StatusBadge :status="product.status" />
      </span>
      <span class="mt-1 block text-sm text-gray-600 dark:text-gray-400">
        {{ product.tagline }}
      </span>
    </span>
  </NuxtLink>
</template>

<script setup>
/**
 * ProductTile — a small, single-link summary of a product: mark, name, status
 * and tagline. For lists where the reader is scanning names rather than reading
 * descriptions, such as "coming next" on the home page.
 *
 * @example
 * <ProductTile :product="product" />
 */
defineProps({
  /**
   * A product decorated by `useProducts().decorate()`.
   * @type {object}
   */
  product: { type: Object, required: true },
})
</script>
