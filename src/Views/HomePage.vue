<!-- src/Views/HomePage.vue -->
<script setup>
import { onMounted, computed } from 'vue'
import { useProducts } from '@/Composables/UseProducts'
import Banner from '@/Components/Banner.vue'
import AboutSection from '@/Components/AboutSection.vue'
import ProductCard from '@/Components/ProductCard.vue'

const { products, loading, fetchAllProducts } = useProducts()
const featuredProducts = computed(() => products.value.slice(0, 4))

onMounted(() => fetchAllProducts())
</script>

<template>
  <div class="home-page">
    <Banner />

    <section class="featured">

      <div class="section-heading">
        <h2>Featured Products</h2>
      </div>

      <div class="view-all-row">
        <RouterLink to="/products" class="view-all">View all →</RouterLink>
      </div>

      <div v-if="loading" class="loading">
        <p>Loading products...</p>
      </div>

      <div v-else class="products-grid">
        <ProductCard
          v-for="product in featuredProducts"
          :key="product.id"
          :product="product"
        />
      </div>

    </section>

    <AboutSection />

  </div>
</template>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;
@use '@/styles/mixins.scss' as *;    // ← import mixins

.home-page {
  .featured {
    padding: 60px 40px;

    .section-heading {
      @include section-heading;      // ← inside .featured now
    }

    .view-all-row {
      display: flex;
      justify-content: flex-end;
      margin-bottom: 32px;
      margin-top: 24px;

      .view-all {
        font-size: 14px;
        color: $title-color;
        text-decoration: none;
        font-weight: 600;

        &:hover {
          opacity: 0.7;
        }
      }
    }

    .loading {
      text-align: center;
      padding: 40px;
      font-size: 16px;
      color: $text-color;
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 24px;
    }
  }
}
</style>