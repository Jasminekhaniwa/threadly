import { defineStore } from "pinia"
import { ref, computed, watch } from "vue"
import { useToast } from "vue-toastification"

export const useCartStore = defineStore("cart", () => {
  const toast = useToast()

  const savedCart = localStorage.getItem("cart")
  const items = ref(savedCart ? JSON.parse(savedCart) : [])

  watch(items, (newItems) => {
    localStorage.setItem("cart", JSON.stringify(newItems))
  }, { deep: true })

  function addItem(product) {
    const existingItem = items.value.find((item) => item.id === product.id)
    if (existingItem) {
      existingItem.quantity++
      toast.info(`${product.title.slice(0, 20)}... quantity successfully updated! `)
    } else {
      items.value.push({ ...product, quantity: 1 })
      toast.success(`${product.title.slice(0, 20)} successfully added to cart! `)
    }
  }

  function removeItem(productId) {
    items.value = items.value.filter((item) => item.id !== productId)
    toast.error('Item removed from cart 🗑️')
  }

  function increaseQuantity(productId) {
    const item = items.value.find((item) => item.id === productId)
    if (item) item.quantity++
  }

  function decreaseQuantity(productId) {
    const item = items.value.find((item) => item.id === productId)
    if (item) {
      if (item.quantity == 1) {
        removeItem(productId)
      } else {
        item.quantity--
      }
    }
  }

  function clearCart() {
    items.value = []
    localStorage.removeItem('cart')
    toast.warning('Cart cleared! 🗑️')
  }

  const totalItems = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const totalPrice = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  return {
    items,
    addItem,
    removeItem,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    totalItems,
    totalPrice,
  }
})