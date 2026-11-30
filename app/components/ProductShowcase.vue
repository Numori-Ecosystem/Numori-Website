<template>
  <article class="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
    <div class="min-w-0" :class="reverse && 'lg:order-2'">
      <div class="flex items-center gap-3">
        <ProductMark :icon="product.icon" :accent="product.accent" />
        <StatusBadge :status="product.status" size="sm" />
      </div>

      <component :is="headingLevel" class="mt-5 text-2xl font-bold sm:text-3xl">
        <NuxtLink :to="product.to" class="rounded-lg hover:underline">
          {{ product.name }}
        </NuxtLink>
      </component>

      <p class="mt-2 text-lg font-medium" :class="styles.text">{{ product.tagline }}</p>

      <p class="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">{{ product.summary }}</p>

      <ul class="mt-6 flex flex-col gap-2.5">
        <li
          v-for="perk in perks"
          :key="perk.title"
          class="flex items-start gap-2.5 text-gray-700 dark:text-gray-300"
        >
          <Icon
            name="mdi:check-circle"
            class="mt-0.5 size-5 shrink-0"
            :class="styles.text"
            aria-hidden="true"
          />
          {{ perk.title }}
        </li>
      </ul>

      <div class="mt-8 flex flex-wrap items-center gap-3">
        <!--
          The live app comes first when there is one. Without one, building from
          source is the honest way to try it, and the product page is the main
          action rather than a link to a download that does not exist.
        -->
        <template v-if="product.url">
          <ExternalButton :href="product.url">{{ $t('common.openApp') }}</ExternalButton>
          <ButtonLink :to="product.to" variant="outline" color="gray">
            {{ $t('common.aboutProduct', { name: product.name }) }}
          </ButtonLink>
        </template>

        <template v-else>
          <ButtonLink :to="product.to">
            {{ $t('common.aboutProduct', { name: product.name }) }}
          </ButtonLink>
          <ExternalButton :href="product.repoUrl" variant="outline" color="gray">
            <Icon name="mdi:github" class="mr-2 size-4" aria-hidden="true" />
            {{ $t('common.buildFromSource') }}
          </ExternalButton>
        </template>
      </div>
    </div>

    <ProductScreenshot
      v-if="product.screenshot"
      v-bind="product.screenshot"
      :class="reverse && 'lg:order-1'"
    />
  </article>
</template>

<script setup>
/**
 * ProductShowcase — a large, two-column feature block for an app people can use
 * today: what it is and why it is different on one side, a screenshot (or its
 * placeholder) on the other, and a direct way in.
 *
 * Unlike ProductCard this is not one big link, because it carries two actions.
 * The product name links to the detail page, and the buttons do the rest.
 *
 * @example
 * <ProductShowcase :product="product" />
 *
 * @example Alternating sides down a page
 * <ProductShowcase v-for="(product, i) in usable" :key="product.slug" :product="product" :reverse="i % 2 === 1" />
 */
import { accentStyles } from '~/utils/accents'

const props = defineProps({
  /**
   * A product decorated by `useProducts().decorate()`.
   * @type {object}
   */
  product: { type: Object, required: true },
  /**
   * Puts the screenshot on the left on wide screens.
   * @type {boolean}
   * @default false
   */
  reverse: { type: Boolean, default: false },
  /**
   * Heading element for the product name, to fit the surrounding outline.
   * @type {string}
   * @default 'h3'
   */
  headingLevel: { type: String, default: 'h3' },
})

const { perksOf } = useProducts()
const perks = computed(() => perksOf(props.product))
const styles = computed(() => accentStyles(props.product.accent))
</script>
