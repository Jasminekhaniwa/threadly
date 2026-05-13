<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '@/stores/useCartStore'

const route = useRoute()
const router = useRouter()
const cart = useCartStore()

const product = ref(null)
const loading = ref(false)
const error = ref(null)

async function fetchProduct() {
  loading.value = true
  error.value = null
  try {
    const res = await fetch(`https://fakestoreapi.com/products/${route.params.id}`)
    product.value = await res.json()
  } catch (err) {
    error.value = 'Failed to load product'
  } finally {
    loading.value = false
  }
}

onMounted(() => fetchProduct())
</script>

<template>
  <div class="product-detail">

    <!-- top navigation buttons -->
    <div class="detail-nav">
      <button class="back-btn" @click="router.back()">
        ← Back
      </button>
      <!-- <RouterLink to="/cart" class="cart-btn">
        🛒 Go to Cart
        <span v-if="cart.totalItems > 0" class="badge">{{ cart.totalItems }}</span>
      </RouterLink> -->
    </div>

    <div v-if="loading" class="loading">
      <p>Loading product...</p>
    </div>

    <div v-else-if="error" class="error">
      <p>{{ error }}</p>
    </div>

    <div v-else-if="product" class="detail-content">
      <div class="detail-image">
        <img :src="product.image" :alt="product.title" />
      </div>

      <div class="detail-info">
        <p class="detail-category">{{ product.category }}</p>
        <h1 class="detail-title">{{ product.title }}</h1>

        <div class="detail-rating">
          <span>⭐ {{ product.rating.rate }}</span>
          <span class="count">({{ product.rating.count }} reviews)</span>
        </div>

        <p class="detail-price">${{ product.price }}</p>
        <p class="detail-description">{{ product.description }}</p>

        <button class="add-to-cart" @click="cart.addItem(product)">
          🛒 Add to Cart
        </button>
      </div>
    </div>

  </div>
</template>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;
@use '@/styles/mixins.scss' as *;

.product-detail {
  background-color: $dark-background;
  padding: 60px 80px;
  
  margin: 0 auto;

  .loading, .error {
    text-align: center;
    padding: 80px;
    font-size: 18px;
    color: $text-color;
  }
  .detail-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 40px;

  .back-btn {
    background: none;
    border: none;
    font-size: 15px;
    font-weight: 600;
    color: $text-color;
    cursor: pointer;
    font-family: 'Poppins', sans-serif;
    transition: 0.3s ease;

    &:hover {
      color: $title-color;
    }
  }

  // .cart-btn {
  //   @include color-button;
  //   text-decoration: none;
  //   position: relative;

  //   .badge {
  //     position: absolute;
  //     top: -8px;
  //     right: -8px;
  //     background-color: white;
  //     color: $title-color;
  //     font-size: 10px;
  //     font-weight: 700;
  //     width: 18px;
  //     height: 18px;
  //     border-radius: 50%;
  //     display: flex;
  //     align-items: center;
  //     justify-content: center;
  //   }
  // }
}

  .detail-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    align-items: center;

    .detail-image {
      background-color: $light-background;
      border-radius: 16px;
      padding: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 450px;

      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
    }

    .detail-info {
      display: flex;
      flex-direction: column;
      gap: 16px;

      .detail-category {
        font-size: 12px;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: $text-color;
        opacity: 0.6;
        margin: 0;
      }

      .detail-title {
        font-size: 26px;
        font-weight: 700;
        font-family: 'Poppins', sans-serif;
        color: $title-color;
        margin: 0;
        line-height: 1.3;
      }

      .detail-rating {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;

        .count {
          color: $text-color;
          opacity: 0.5;
        }
      }

      .detail-price {
        font-size: 32px;
        font-weight: 700;
        color: $title-color;
        margin: 0;
      }

      .detail-description {
        font-size: 14px;
        color: $text-color;
        line-height: 1.8;
        opacity: 0.8;
        margin: 0;
      }

      .add-to-cart {
        @include color-button;
        width: fit-content;
        font-size: 15px;
        padding: 14px 32px;
        margin-top: 8px;
      }
    }
  }
}
</style>