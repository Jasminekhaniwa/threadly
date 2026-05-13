<script setup>
import { useCartStore } from '@/stores/useCartStore'
import { useRouter } from 'vue-router'

const cart = useCartStore()
const router = useRouter()

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

function goToDetail() {
  router.push(`/product/${props.product.id}`)
}
</script>

<template>
  <div class="product-card">
    <div class="product-image" @click="goToDetail">  <!-- ← clickable -->
      <img :src="product.image" :alt="product.title" />
    </div>

    <div class="product-info">
      <p class="product-category">{{ product.category }}</p>
      <h3 class="product-title" @click="goToDetail">{{ product.title }}</h3>

      <div class="product-rating">
        <span class="stars">⭐ {{ product.rating.rate }}</span>
        <span class="count">({{ product.rating.count }})</span>
      </div>

      <div class="product-footer">
        <span class="product-price">${{ product.price }}</span>
        <button class="add-to-cart" @click="cart.addItem(product)">Add to Cart</button>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.product-card {
  border-radius: 12px;
  overflow: hidden;
  background-color: $light-background;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  }

  .product-image {
    width: 100%;
    height: 220px;
    background-color: #f9f9f9;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    cursor: pointer;

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
  }

  .product-info {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;

    .product-category {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: $text-color;
      opacity: 0.6;
      margin: 0;
    }

    .product-title {
      font-size: 14px;
      font-weight: 600;
      font-family: 'Poppins', sans-serif;
      color: $title-color;
      margin: 0;
      display: -webkit-box;
      line-clamp: 2;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .product-rating {
      display: flex;
      align-items: center;
      gap: 6px;

      .stars {
        font-size: 13px;
      }

      .count {
        font-size: 12px;
        color: $text-color;
        opacity: 0.5;
      }
    }

    .product-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 8px;

      .product-price {
        font-size: 18px;
        font-weight: 700;
        color: $title-color;
      }

      .add-to-cart {
        padding: 8px 14px;
        background-color: $title-color;
        color: white;
        border: none;
        border-radius: 8px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: opacity 0.3s ease;

        &:hover {
          opacity: 0.85;
        }
      }
    }
  }
}
</style>