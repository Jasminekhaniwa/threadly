<script setup>
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/useCartStore'
import { useForm, useField } from 'vee-validate'
import * as yup from 'yup'
import { ref } from 'vue'

const router = useRouter()
const cart = useCartStore()
const step = ref(1)

// ---- YUP SCHEMAS ----

const step1Schema = yup.object({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  email: yup.string().email('Enter a valid email').required('Email is required'),
  phone: yup.string().min(10, 'Enter a valid phone number').required('Phone is required'),
})

const step2Schema = yup.object({
  address: yup.string().required('Address is required'),
  city: yup.string().required('City is required'),
  state: yup.string().required('State is required'),
  zip: yup.string().matches(/^\d{4,6}$/, 'Enter a valid ZIP code').required('ZIP is required'),
})

const step3Schema = yup.object({
  cardName: yup.string().required('Name on card is required'),
  cardNumber: yup.string()
    .matches(/^\d{16}$/, 'Enter a valid 16 digit card number')
    .required('Card number is required'),
  expiry: yup.string()
    .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Enter valid expiry MM/YY')
    .required('Expiry is required'),
  cvv: yup.string()
    .matches(/^\d{3}$/, 'CVV must be 3 digits')
    .required('CVV is required'),
})

// ---- STEP 1 FORM ----
const { handleSubmit: handleStep1, errors: errors1 } = useForm({
  validationSchema: step1Schema
})
const { value: firstName } = useField('firstName')
const { value: lastName } = useField('lastName')
const { value: email } = useField('email')
const { value: phone } = useField('phone')

// ---- STEP 2 FORM ----
const { handleSubmit: handleStep2, errors: errors2 } = useForm({
  validationSchema: step2Schema
})
const { value: address } = useField('address')
const { value: city } = useField('city')
const { value: state } = useField('state')
const { value: zip } = useField('zip')

// ---- STEP 3 FORM ----
const { handleSubmit: handleStep3, errors: errors3 } = useForm({
  validationSchema: step3Schema
})
const { value: cardName } = useField('cardName')
const { value: cardNumber } = useField('cardNumber')
const { value: expiry } = useField('expiry')
const { value: cvv } = useField('cvv')

// ---- SUBMIT HANDLERS ----
const nextStep1 = handleStep1(() => { step.value = 2 })
const nextStep2 = handleStep2(() => { step.value = 3 })
const submitOrder = handleStep3(() => {
  cart.clearCart()
  router.push('/order-success')
})

function prevStep() {
  if (step.value > 1) step.value--
}
</script>

<template>
  <div class="checkout-page">

    <div class="checkout-header">
      <h1>Checkout</h1>
      <p>Complete your order</p>
    </div>

    <div class="checkout-container">
      <div class="checkout-form">

        <!-- steps indicator -->
        <div class="steps">
          <div class="step" :class="{ active: step >= 1, done: step > 1 }">
            <span class="step-number">1</span>
            <span class="step-label">Personal</span>
          </div>
          <div class="step-line" :class="{ active: step > 1 }"></div>
          <div class="step" :class="{ active: step >= 2, done: step > 2 }">
            <span class="step-number">2</span>
            <span class="step-label">Address</span>
          </div>
          <div class="step-line" :class="{ active: step > 2 }"></div>
          <div class="step" :class="{ active: step >= 3 }">
            <span class="step-number">3</span>
            <span class="step-label">Payment</span>
          </div>
        </div>

        <!-- Step 1 — Personal Info -->
        <div v-if="step === 1" class="form-section">
          <h2>Personal Information</h2>
          <div class="form-row">
            <div class="form-group">
              <label>First Name<span class="required">*</span></label>
              <input
                v-model="firstName"
                type="text"
                placeholder="John"
                :class="{ 'input-error': errors1.firstName }"
              />
              <span class="error-msg" v-if="errors1.firstName">{{ errors1.firstName }}</span>
            </div>
            <div class="form-group">
              <label>Last Name<span class="required">*</span></label>
              <input
                v-model="lastName"
                type="text"
                placeholder="Doe"
                :class="{ 'input-error': errors1.lastName }"
              />
              <span class="error-msg" v-if="errors1.lastName">{{ errors1.lastName }}</span>
            </div>
          </div>
          <div class="form-group">
            <label>Email<span class="required">*</span></label>
            <input
              v-model="email"
              type="email"
              placeholder="john@email.com"
              :class="{ 'input-error': errors1.email }"
            />
            <span class="error-msg" v-if="errors1.email">{{ errors1.email }}</span>
          </div>
          <div class="form-group">
            <label>Phone<span class="required">*</span></label>
            <input
              v-model="phone"
              type="tel"
              placeholder="+977 98XXXXXXXX"
              :class="{ 'input-error': errors1.phone }"
            />
            <span class="error-msg" v-if="errors1.phone">{{ errors1.phone }}</span>
          </div>
          <button class="next-btn" @click="nextStep1">Next → Address</button>
        </div>

        <!-- Step 2 — Address -->
        <div v-if="step === 2" class="form-section">
          <h2>Shipping Address</h2>
          <div class="form-group">
            <label>Street Address<span class="required">*</span></label>
            <input
              v-model="address"
              type="text"
              placeholder="123 Main Street"
              :class="{ 'input-error': errors2.address }"
            />
            <span class="error-msg" v-if="errors2.address">{{ errors2.address }}</span>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>City</label>
              <input
                v-model="city"
                type="text"
                placeholder="Kathmandu"
                :class="{ 'input-error': errors2.city }"
              />
              <span class="error-msg" v-if="errors2.city">{{ errors2.city }}</span>
            </div>
            <div class="form-group">
              <label>State</label>
              <input
                v-model="state"
                type="text"
                placeholder="Bagmati"
                :class="{ 'input-error': errors2.state }"
              />
              <span class="error-msg" v-if="errors2.state">{{ errors2.state }}</span>
            </div>
          </div>
          <div class="form-group">
            <label>ZIP Code</label>
            <input
              v-model="zip"
              type="text"
              placeholder="44600"
              :class="{ 'input-error': errors2.zip }"
            />
            <span class="error-msg" v-if="errors2.zip">{{ errors2.zip }}</span>
          </div>
          <div class="form-buttons">
            <button class="back-btn" @click="prevStep">← Back</button>
            <button class="next-btn" @click="nextStep2">Next → Payment</button>
          </div>
        </div>

        <!-- Step 3 — Payment -->
        <div v-if="step === 3" class="form-section">
          <h2>Payment Details</h2>
          <div class="form-group">
            <label>Name on Card<span class="required">*</span></label>
            <input
              v-model="cardName"
              type="text"
              placeholder="John Doe"
              :class="{ 'input-error': errors3.cardName }"
            />
            <span class="error-msg" v-if="errors3.cardName">{{ errors3.cardName }}</span>
          </div>
          <div class="form-group">
            <label>Card Number<span class="required">*</span></label>
            <input
              v-model="cardNumber"
              type="text"
              placeholder="1234567890123456"
              maxlength="16"
              :class="{ 'input-error': errors3.cardNumber }"
            />
            <span class="error-msg" v-if="errors3.cardNumber">{{ errors3.cardNumber }}</span>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Expiry Date<span class="required">*</span></label>
              <input
                v-model="expiry"
                type="text"
                placeholder="MM/YY"
                maxlength="5"
                :class="{ 'input-error': errors3.expiry }"
              />
              <span class="error-msg" v-if="errors3.expiry">{{ errors3.expiry }}</span>
            </div>
            <div class="form-group">
              <label>CVV<span class="required">*</span></label>
              <input
                v-model="cvv"
                type="password"
                placeholder="***"
                maxlength="3"
                :class="{ 'input-error': errors3.cvv }"
              />
              <span class="error-msg" v-if="errors3.cvv">{{ errors3.cvv }}</span>
            </div>
          </div>
          <div class="form-buttons">
            <button class="back-btn" @click="prevStep">← Back</button>
            <button class="place-order-btn" @click="submitOrder">Place Order ✓</button>
          </div>
        </div>

      </div>

      <!-- Order Summary -->
      <div class="order-summary">
        <h2>Order Summary</h2>
        <div class="summary-items">
          <div v-for="item in cart.items" :key="item.id" class="summary-item">
            <img :src="item.image" :alt="item.title" />
            <div class="summary-item-info">
              <p class="summary-item-title">{{ item.title.slice(0, 25) }}...</p>
              <p class="summary-item-qty">Qty: {{ item.quantity }}</p>
            </div>
            <p class="summary-item-price">${{ (item.price * item.quantity).toFixed(2) }}</p>
          </div>
        </div>
        <div class="summary-divider"></div>
        <div class="summary-row">
          <span>Subtotal</span>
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
      </div>

    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;
@use '@/styles/mixins.scss' as *;

.checkout-page {
  padding: 40px;
  max-width: 1100px;
  margin: 0 auto;

  .checkout-header {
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

  .checkout-container {
    display: grid;
    grid-template-columns: 1fr 380px;
    gap: 32px;
    align-items: start;
  }

  // Steps indicator
  .steps {
    display: flex;
    align-items: center;
    margin-bottom: 32px;

    .step {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;

      .step-number {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background-color: rgba(0,0,0,0.1);
        color: $text-color;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 13px;
        font-weight: 700;
        transition: 0.3s ease;
      }

      .step-label {
        font-size: 11px;
        color: $text-color;
        opacity: 0.6;
      }

      &.active .step-number {
        background-color: $title-color;
        color: white;
      }

      &.done .step-number {
        background-color: green;
        color: white;
      }
    }

    .step-line {
      flex: 1;
      height: 2px;
      background-color: rgba(0,0,0,0.1);
      margin: 0 8px 16px;
      transition: 0.3s ease;

      &.active {
        background-color: $title-color;
      }
    }
  }

  // Form
  .checkout-form {
    background-color: $light-background;
    border-radius: 12px;
    padding: 32px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.06);

    .form-section {
      h2 {
        font-size: 18px;
        font-weight: 700;
        font-family: 'Poppins', sans-serif;
        color: $title-color;
        margin: 0 0 24px;
      }

      .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 16px;
      }

      .form-group {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-bottom: 16px;

        label {
          font-size: 13px;
          font-weight: 600;
          color: $text-color;
        }

        input {
          padding: 12px 16px;
          border: 1px solid rgba(0,0,0,0.12);
          border-radius: 8px;
          font-size: 14px;
          font-family: 'Poppins', sans-serif;
          color: $title-color;
          background-color: white;
          transition: border 0.3s ease;
          outline: none;

          &:focus {
            border-color: $title-color;
          }

          &::placeholder {
            color: rgba(0,0,0,0.3);
          }
        }
        .error-msg{
          color:red;
          font-size: 11px;

        }
        .required{
          color: red;
          font-weight: 600;
        }
      }

      .form-buttons {
        display: flex;
        justify-content: space-between;
        margin-top: 8px;
      }

      .next-btn, .place-order-btn {
        @include color-button;
        margin-top: 8px;
      }

      .back-btn {
        @include line-button;
        margin-top: 8px;
      }

      .place-order-btn {
        background-color: green;
        border-color: green;
      }
    }
  }

  // Order Summary
  .order-summary {
    background-color: $light-background;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.06);
    position: sticky;
    top: 100px;

    h2 {
      font-size: 18px;
      font-weight: 700;
      font-family: 'Poppins', sans-serif;
      color: $title-color;
      margin: 0 0 20px;
    }

    .summary-items {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-bottom: 16px;

      .summary-item {
        display: flex;
        align-items: center;
        gap: 12px;

        img {
          width: 50px;
          height: 50px;
          object-fit: contain;
          background: #f9f9f9;
          border-radius: 8px;
          padding: 4px;
        }

        .summary-item-info {
          flex: 1;

          .summary-item-title {
            font-size: 12px;
            font-weight: 600;
            color: $title-color;
            margin: 0 0 2px;
          }

          .summary-item-qty {
            font-size: 11px;
            color: $text-color;
            opacity: 0.6;
            margin: 0;
          }
        }

        .summary-item-price {
          font-size: 13px;
          font-weight: 700;
          color: $title-color;
          margin: 0;
        }
      }
    }

    .summary-divider {
      height: 1px;
      background-color: rgba(0,0,0,0.08);
      margin: 12px 0;
    }

    .summary-row {
      display: flex;
      justify-content: space-between;
      font-size: 14px;
      color: $text-color;
      margin-bottom: 8px;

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
  }
}
</style>