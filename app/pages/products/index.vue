<template>
  <div>
    <PageHeader
      wash
      :title="$t('products.index.title')"
      :subtitle="
        $t('products.index.subtitle', { ready: usable.length, upcoming: upcoming.length })
      "
    />

    <div class="container-page flex flex-col gap-20 py-12 sm:py-16">
      <!-- ─── Try it today ──────────────────────────────────────── -->
      <!--
        A fixed id rather than useId(): the work-in-progress banner's "See what's
        ready" link points straight here.
      -->
      <section aria-labelledby="ready">
        <div class="reveal mb-10 max-w-2xl">
          <h2 id="ready" class="text-2xl font-bold sm:text-3xl">
            {{ $t('products.index.readyTitle') }}
          </h2>
          <p class="mt-2 text-gray-600 dark:text-gray-400">{{ $t('products.index.readyBody') }}</p>
        </div>

        <div class="flex flex-col gap-16 sm:gap-20">
          <ProductShowcase
            v-for="(product, index) in usable"
            :key="product.slug"
            class="reveal"
            :product="product"
            :reverse="index % 2 === 1"
          />
        </div>
      </section>

      <!-- ─── On the way ────────────────────────────────────────── -->
      <section :aria-labelledby="ids.next">
        <div class="reveal mb-6 max-w-2xl">
          <h2 :id="ids.next" class="text-2xl font-bold">{{ $t('products.index.nextTitle') }}</h2>
          <p class="mt-2 text-gray-600 dark:text-gray-400">{{ $t('products.index.nextBody') }}</p>
        </div>

        <ul class="reveal-stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="product in upcoming" :key="product.slug">
            <ProductCard :product="product" compact />
          </li>
        </ul>
      </section>

      <!-- ─── For developers ────────────────────────────────────── -->
      <section :aria-labelledby="ids.developers">
        <div class="reveal mb-6 max-w-2xl">
          <h2 :id="ids.developers" class="text-2xl font-bold">
            {{ $t('products.index.devTitle') }}
          </h2>
          <p class="mt-2 text-gray-600 dark:text-gray-400">{{ $t('products.index.devBody') }}</p>
        </div>

        <ul class="reveal-stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="product in forDevelopers" :key="product.slug">
            <ProductCard :product="product" compact />
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<script setup>
/**
 * Products index, ordered by what a visitor can do with each product.
 *
 * Apps that can be used today come first, each with a screenshot and a direct
 * way in. Apps still being built or not yet started follow as compact cards, and
 * the platform services and developer libraries close the page in their own
 * section, so someone looking for an app never has to read past a CRDT server.
 *
 * This replaced a status filter whose options were development stages ("Alpha",
 * "Pre-alpha"), which asked visitors to know our release vocabulary before they
 * could find anything. The status still shows on every card.
 */
const { t } = useI18n()
const { usable, upcoming, forDevelopers } = useProducts()

usePageSeo({
  title: t('products.meta.title'),
  description: t('products.meta.description'),
})

const ids = {
  next: useId(),
  developers: useId(),
}
</script>
