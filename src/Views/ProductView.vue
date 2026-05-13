<!-- src/Views/ProductView.vue -->
<script setup>
import { onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useProducts } from '@/Composables/UseProducts'
import ProductCard from '@/Components/ProductCard.vue'

const route = useRoute()
const { products, loading, error, fetchAllProducts, fetchByCategory } = useProducts()

function loadProducts() {
  if (route.path === '/men') {
    fetchByCategory("men's clothing")
  } else if (route.path === '/women') {
    fetchByCategory("women's clothing")
  } else {
    fetchAllProducts()
  }
}

onMounted(() => loadProducts())

// re-fetch when route changes
watch(() => route.path, () => loadProducts())
</script>

<template>
  <div class="products-page">

    <div class="products-header">
      <h1 v-if="route.path === '/men'">Men's Collection</h1>
      <h1 v-else-if="route.path === '/women'">Women's Collection</h1>
      <h1 v-else>All Products</h1>
      <p>{{ products.length }} items found</p>
    </div>

    <div v-if="loading">
      <p>Loading products...</p>
    </div>

    <div v-else-if="error">
      <p>{{ error }}</p>
    </div>

    <div v-else class="products-grid">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>

  </div>
</template>

<style scoped lang="scss">
@use "@/styles/variables.scss" as *;
.products-page{
  padding: 40px;
  background-color: $dark-background;

  .products-header {
    margin-bottom: 32px;

    h1 {
      font-size: 28px;
      font-weight: 700;
      font-family: 'Poppins', sans-serif;
      margin: 0 0 6px;
    }

    p {
      font-size: 14px;
      opacity: 0.6;
      margin: 0;
    }
  }

  .products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 24px;
  }
}
</style>