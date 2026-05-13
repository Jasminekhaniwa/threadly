<!-- src/Components/Footer.vue -->
<template>
  <footer class="footer">

    <div class="footer-content">

      <!-- Logo + description -->
      <div class="footer-brand">
        <h2 class="footer-logo">Threadly</h2>
        <p class="footer-desc">
          Curated fashion for the modern wardrobe. Timeless, elegant, and effortlessly stylish.
        </p>
        <div class="social-icons">
          <a href="#" aria-label="Instagram">
            <font-awesome-icon :icon="['fab', 'instagram']" />
          </a>
          <a href="#" aria-label="Facebook">
            <font-awesome-icon :icon="['fab', 'facebook']" />
          </a>
          <a href="#" aria-label="Twitter">
            <font-awesome-icon :icon="['fab', 'twitter']" />
          </a>
          <a href="#" aria-label="Github">
            <font-awesome-icon :icon="['fab', 'github']" />
          </a>
        </div>
      </div>

      <!-- Quick Links -->
      <div class="footer-links">
        <h3>Quick Links</h3>
        <ul>
          <li><RouterLink to="/">Home</RouterLink></li>
          <li><RouterLink to="/products">Products</RouterLink></li>
          <li><RouterLink to="/men">Men</RouterLink></li>
          <li><RouterLink to="/women">Women</RouterLink></li>
          <li><RouterLink to="/contact">Contact</RouterLink></li>
        </ul>
      </div>

      <!-- Customer Service -->
      <div class="footer-links">
        <h3>Customer Service</h3>
        <ul>
          <li><RouterLink to="/cart">My Cart</RouterLink></li>
          <li><RouterLink to="/checkout">Checkout</RouterLink></li>
          <li><a href="#">FAQs</a></li>
          <li><a href="#">Shipping Policy</a></li>
          <li><a href="#">Return Policy</a></li>
        </ul>
      </div>

      <!-- Newsletter -->
      <div class="footer-newsletter">
        <h3>Newsletter</h3>
        <p>Subscribe to get the latest deals and updates.</p>
        <div class="newsletter-form">
          <input
            v-model="email"
            type="email"
            placeholder="Enter your email"
          />
          <button @click="subscribe">Subscribe</button>
        </div>
        <p class="success-msg" v-if="subscribed">✅ Thank you for subscribing!</p>
      </div>

    </div>

    <!-- Copyright -->
    <div class="footer-bottom">
      <h2 class="footer-logo">Threadly</h2>

<!-- copyright -->
<p>© {{ new Date().getFullYear() }} Threadly. All rights reserved.</p>
    </div>

  </footer>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const subscribed = ref(false)

function subscribe() {
  if (email.value.trim() && email.value.includes('@')) {
    subscribed.value = true
    email.value = ''
    setTimeout(() => subscribed.value = false, 3000)
  }
}
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;
@use '@/styles/mixins.scss' as *;

.footer {
  background-color: $title-color;
  // background-size: cover;
  // background-position: center;
  // background-repeat: no-repeat;
  color: white;
  padding: 60px 60px 0;
  

  .footer-content {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 2fr;
    gap: 40px;
    padding-bottom: 40px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);

    // Brand
    .footer-brand {
      display: flex;
      flex-direction: column;
      gap: 16px;

      .footer-logo {
        font-size: 28px;
        font-weight: 700;
        font-family: 'Poppins', sans-serif;
        letter-spacing: 0.1em;
        margin: 0;
        color: white;
      }

      .footer-desc {
        font-size: 14px;
        line-height: 1.8;
        opacity: 0.7;
        margin: 0;
      }

      .social-icons {
        display: flex;
        gap: 16px;
        margin-top: 8px;

        a {
          color: white;
          font-size: 18px;
          opacity: 0.7;
          transition: 0.3s ease;
          text-decoration: none;

          &:hover {
            opacity: 1;
            transform: translateY(-2px);
          }
        }
      }
    }

    // Links
    .footer-links {
      display: flex;
      flex-direction: column;
      gap: 16px;

      h3 {
        font-size: 15px;
        font-weight: 600;
        font-family: 'Poppins', sans-serif;
        color: white;
        margin: 0;
      }

      ul {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 10px;

        li {
          a {
            font-size: 14px;
            color: white;
            opacity: 0.7;
            text-decoration: none;
            transition: 0.3s ease;

            &:hover {
              opacity: 1;
              padding-left: 4px;
            }
          }
        }
      }
    }

    // Newsletter
    .footer-newsletter {
      display: flex;
      flex-direction: column;
      gap: 12px;

      h3 {
        font-size: 15px;
        font-weight: 600;
        font-family: 'Poppins', sans-serif;
        color: white;
        margin: 0;
      }

      p {
        font-size: 14px;
        opacity: 0.7;
        margin: 0;
        line-height: 1.6;
      }

      .newsletter-form {
        display: flex;
        gap: 0;
        margin-top: 4px;

        input {
          flex: 1;
          padding: 12px 16px;
          border: none;
          border-radius: 8px 0 0 8px;
          font-size: 13px;
          font-family: 'Poppins', sans-serif;
          outline: none;
          background-color: rgba(255, 255, 255, 0.15);
          color: white;

          &::placeholder {
            color: rgba(255, 255, 255, 0.5);
          }

          &:focus {
            background-color: rgba(255, 255, 255, 0.2);
          }
        }

        button {
          padding: 12px 20px;
          background-color: white;
          color: $title-color;
          border: none;
          border-radius: 0 8px 8px 0;
          font-size: 13px;
          font-weight: 600;
          font-family: 'Poppins', sans-serif;
          cursor: pointer;
          transition: 0.3s ease;

          &:hover {
            opacity: 0.9;
          }
        }
      }

      .success-msg {
        font-size: 13px;
        color: rgb(134, 239, 172);
        opacity: 1 !important;
        margin: 0;
      }
    }
  }

  // Copyright
  .footer-bottom {
    padding: 20px 0;
    text-align: center;

    p {
      font-size: 13px;
      opacity: 0.5;
      margin: 0;
    }
  }
}
</style>