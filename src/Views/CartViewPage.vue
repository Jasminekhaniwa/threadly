<!-- src/Views/CartView.vue -->
<script setup>
import { useCartStore } from '@/stores/useCartStore'
import { RouterLink } from 'vue-router'

const cart = useCartStore()
</script>

<template>
  <div class="cart-page">
    

    <div class="cart-header">
      <h1>Your Cart</h1>
      <p>{{ cart.totalItems }} items</p>
    </div>

    <!-- empty cart -->
    <div v-if="cart.items.length === 0" class="cart-empty">
      <p>🛒 Your cart is empty</p>
      <RouterLink to="/products" class="btn-primary">Continue Shopping</RouterLink>
    </div>

    <!-- cart items -->
    <div v-else class="cart-content">

      <div class="cart-items">
        <div
          v-for="item in cart.items"
          :key="item.id"
          class="cart-item"
        >
          <img :src="item.image" :alt="item.title" class="item-image" />

          <div class="item-details">
            <p class="item-category">{{ item.category }}</p>
            <h3 class="item-title">{{ item.title }}</h3>
            <p class="item-price">${{ item.price }}</p>
          </div>

          <div class="item-actions">
            <div class="quantity-control">
              <button @click="cart.decreaseQuantity(item.id)">−</button>
              <span>{{ item.quantity }}</span>
              <button @click="cart.increaseQuantity(item.id)">+</button>
            </div>
            <p class="item-total">${{ (item.price * item.quantity).toFixed(2) }}</p>
            <button class="remove-btn" @click="cart.removeItem(item.id)">Remove</button>
          </div>

        </div>
      </div>

      <!-- order summary -->
      <div class="cart-summary">
        <h2>Order Summary</h2>

        <div class="summary-row">
          <span>Subtotal ({{ cart.totalItems }} items)</span>
          <span>${{ cart.totalPrice.toFixed(2) }}</span>
        </div>

        <div class="summary-row">
          <span>Shipping</span>
          <span class="free">Free</span>
        </div>

        <div class="summary-divider"></div>

        <div class="summary-row total">
          <span>Total</span>
          <span>${{ cart.totalPrice.toFixed(2) }}</span>
        </div>
        <div class="checkout">
        <RouterLink to="/checkout" class="checkout-btn ">Proceed to Checkout</RouterLink>
        </div>
        <div class="continue">
        <RouterLink to="/products" class="continue-link">← Continue Shopping</RouterLink>
         </div>
      </div>

    </div>

  </div>
</template>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;
@use '@/styles/mixins.scss' as *;

.cart-page {
  padding: 40px;
  max-width: 1100px;
  margin: 0 auto;
  // background-color: $dark-background;

  .cart-header {
    margin-bottom: 32px;

    h1 {
      font-size: 28px;
      font-weight: 700;
      font-family: 'Poppins', sans-serif;
      color: $title-color;
      margin: 0 0 6px;
    }

    p {
      font-size: 14px;
      color: $text-color;
      opacity: 0.6;
      margin: 0;
    }
  }

  .cart-empty {
    text-align: center;
    padding: 80px 0;

    p {
      font-size: 20px;
      color: $text-color;
      margin-bottom: 24px;
    }

    .btn-primary {
      @include color-button;
      text-decoration: none;
    }
  }

  .cart-content {
    display: grid;
    grid-template-columns: 1fr 340px;
    gap: 32px;
    align-items: start;

    // Cart Items
    .cart-items {
      display: flex;
      flex-direction: column;
      gap: 16px;

      .cart-item {
        display: flex;
        align-items: center;
        gap: 20px;
        padding: 20px;
        background-color: $light-background;
        border-radius: 12px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);

        .item-image {
          width: 90px;
          height: 90px;
          object-fit: contain;
          background: #f9f9f9;
          border-radius: 8px;
          padding: 8px;
        }

        .item-details {
          flex: 1;

          .item-category {
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: $text-color;
            opacity: 0.5;
            margin: 0 0 4px;
          }

          .item-title {
            font-size: 14px;
            font-weight: 600;
            font-family: 'Poppins', sans-serif;
            color: $title-color;
            margin: 0 0 6px;
          }

          .item-price {
            font-size: 14px;
            color: $text-color;
            margin: 0;
          }
        }

        .item-actions {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;

          .quantity-control {
            display: flex;
            align-items: center;
            gap: 12px;
            border: 1px solid rgba(0,0,0,0.1);
            border-radius: 8px;
            padding: 4px 10px;

            button {
              background: none;
              border: none;
              font-size: 18px;
              cursor: pointer;
              color: $title-color;
              font-weight: 600;
              padding: 0;
            }

            span {
              font-size: 15px;
              font-weight: 600;
              min-width: 20px;
              text-align: center;
            }
          }

          .item-total {
            font-size: 16px;
            font-weight: 700;
            color: $title-color;
            margin: 0;
          }

          .remove-btn {
            background: none;
            border: none;
            font-size: 12px;
            color: red;
            cursor: pointer;
            opacity: 0.7;
            transition: opacity 0.3s ease;

            &:hover {
              opacity: 1;
            }
          }
        }
      }
    }

    // Order Summary
    .cart-summary {
      background-color: $light-background;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
      position: sticky;
      top: 100px;

      h2 {
        font-size: 18px;
        font-weight: 700;
        font-family: 'Poppins', sans-serif;
        color: $title-color;
        margin: 0 0 20px;
      }

      .summary-row {
        display: flex;
        justify-content: space-between;
        font-size: 14px;
        color: $text-color;
        margin-bottom: 12px;

        .free {
          color: green;
          font-weight: 600;
        }

        &.total {
          font-size: 16px;
          font-weight: 700;
          color: $title-color;
          margin-top: 4px;
        }
      }

      .summary-divider {
        height: 1px;
        background-color: rgba(0,0,0,0.08);
        margin: 16px 0;
      }.checkout{
         margin-top: 20px;
        .checkout-btn {
        @include color-button;
        width: 100%;     
      }
      }
      .continue{
        margin-top: 20px;
        display: block;
        .continue-link {
        
        text-align: center;
        
        font-size: 13px;
        color: $text-color;
        text-decoration: none;
        opacity: 0.7;

        &:hover {
          opacity: 1;
        }
      }

      }

      
    }
  }
}
</style>