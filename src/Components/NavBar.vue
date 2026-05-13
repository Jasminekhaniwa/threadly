<script setup>
import { RouterLink } from 'vue-router'
import { useCartStore } from '@/stores/useCartStore'

const cart = useCartStore()
</script>

<template>
  <div class="navbar-container">
    <div class="navbar-content">

      <!-- left — logo -->
      <RouterLink to="/" class="navbar-logo">Threadly</RouterLink>

      <!-- center — links -->
      <div class="navbar-items">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/products">Products</RouterLink>
        <RouterLink to="/men">Men</RouterLink>
        <RouterLink to="/women">Women</RouterLink>
        <RouterLink to="/contact">Contact</RouterLink>
      </div>

      <!-- right — cart -->
      <RouterLink to="/cart" class="cart-icon">
        <font-awesome-icon icon="cart-shopping" />
        <span v-if="cart.totalItems > 0" class="badge">{{ cart.totalItems }}</span>
      </RouterLink>

    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.navbar-container {
  background-color: $light-background;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;

  .navbar-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 40px;
    

    // left — logo
    .navbar-logo {
      font-size: 22px;
      font-weight: 700;
      font-family: 'Cormorant Garamond', serif;
      color: $title-color;
      text-decoration: none;
      letter-spacing: 0.08em;
      min-width: 120px;   // ← same width as cart side to keep links centered
    }

    // center — links
    .navbar-items {
      display: flex;
      gap: 45px;
      padding: 24px 0;
      

      a {
        color: $text-color;
        text-decoration: none;
        font-size: 16px;
        font-weight: 700;
        font-family: 'Poppins', sans-serif;
        transition: 0.3s ease;

        &:hover {
          color: $title-color;
        }

        &.router-link-active {
          color: $title-color;
          border-bottom: 2px solid $title-color;
          padding-bottom: 2px;
        }
      }
    }

    // right — cart
    .cart-icon {
      position: relative;
      text-decoration: none;
      font-size: 22px;
      color: $text-color;
      transition: 0.3s ease;
      min-width: 120px;    // ← same width as logo to balance layout
      display: flex;
      justify-content: flex-end;

      &:hover {
        color: $title-color;
      }

      .badge {
        position: absolute;
        top: -8px;
        right: -2px;
        background-color: $title-color;
        color: white;
        font-size: 10px;
        font-weight: 700;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
  }
}
</style>