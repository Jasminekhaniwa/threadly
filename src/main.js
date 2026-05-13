// src/main.js
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import Toast, { POSITION } from 'vue-toastification'
import 'vue-toastification/dist/index.css'
import App from './App.vue'
import './styles/main.scss'
import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import HomePage from './Views/HomePage.vue'
import ProductView from './Views/ProductView.vue'
import CartViewPage from './Views/CartViewPage.vue'
import ProductDetails from './Views/ProductDetails.vue'
import CheckoutView from './Views/CheckoutView.vue'
import ContactView from './Views/ContactView.vue'



library.add(fas, fab, far)

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomePage},
    { path: '/products', component: ProductView },
    { path: '/men', component: ProductView },
    { path: '/women', component: ProductView },
    { path: '/cart', component: CartViewPage},
    { path: '/product/:id', component: ProductDetails},
    {path:"/checkout", component:CheckoutView},
    {path:"/contact", component:ContactView},
  ]
})

createApp(App)
  .component('font-awesome-icon', FontAwesomeIcon)
  .use(createPinia())
  .use(router)
  .use(Toast, {
  position: POSITION.TOP_RIGHT,  // ← use the constant instead
  timeout: 3000,
  closeOnClick: true,
  pauseOnHover: true,
  
})
  .mount('#app')