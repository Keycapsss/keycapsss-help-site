<script setup lang="ts">
import { computed } from "vue";
import { useData } from "vitepress";
import type { ShopProduct } from "../shopProduct";

defineProps<{ placement: "aside" | "inline" }>();

const { frontmatter } = useData();
// Set at build time from the "product" frontmatter, see transformPageData in config.mts
const product = computed(
  () => frontmatter.value.productCard as ShopProduct | undefined,
);
</script>

<template>
  <a
    v-if="product"
    class="product-card"
    :class="`product-card--${placement}`"
    :href="product.url"
    target="_blank"
    rel="noopener"
  >
    <img
      class="image"
      :src="product.image"
      alt=""
    >
    <span class="details">
      <span class="title">{{ product.title }}</span>
      <span class="purchase">
        <span class="action">Buy here</span>
        <span class="price">{{ product.price }}</span>
      </span>
    </span>
  </a>
</template>

<style scoped>
.product-card {
  display: flex;
  gap: 16px;
  align-items: center;
  padding: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background-color: var(--vp-c-bg-soft);
  transition: border-color 0.25s;
}

.product-card:hover {
  border-color: var(--vp-c-brand-1);
}

.product-card--inline {
  margin-bottom: 32px;
}

.product-card--aside {
  flex-direction: column;
  align-items: stretch;
  margin-bottom: 24px;
}

.image {
  flex-shrink: 0;
  width: 96px;
  aspect-ratio: 1;
  border-radius: 8px;
  background-color: #fff;
  object-fit: contain;
}

.product-card--aside .image {
  width: 100%;
}

.details {
  display: flex;
  flex-grow: 1;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.purchase {
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: space-between;
}

.title {
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: var(--vp-c-text-1);
}

.product-card--aside .title {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}

.price {
  font-size: 18px;
  font-weight: 600;
  line-height: 24px;
  color: var(--vp-c-text-1);
}

.action {
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: var(--vp-c-brand-1);
}
</style>

<style>
/* The aside is only visible from 1280px on, so the card moves there from above the content */
@media (min-width: 1280px) {
  .VPDoc.has-aside .product-card--inline {
    display: none;
  }
}
</style>
