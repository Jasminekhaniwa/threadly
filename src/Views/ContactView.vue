<!-- src/Views/ContactView.vue -->
<script setup>
import { useForm, useField } from 'vee-validate'
import * as yup from 'yup'
import { ref } from 'vue'

const submitted = ref(false)

const schema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Enter a valid email').required('Email is required'),
  subject: yup.string().required('Subject is required'),
  message: yup.string().min(10, 'Message must be at least 10 characters').required('Message is required'),
})

const { handleSubmit, errors } = useForm({ validationSchema: schema })

const { value: name } = useField('name')
const { value: email } = useField('email')
const { value: subject } = useField('subject')
const { value: message } = useField('message')

const onSubmit = handleSubmit(() => {
  submitted.value = true
})
</script>

<template>
  <div class="contact-page">

    <div class="contact-heading">
      <h2>Contact Us</h2>
    </div>

    <div class="contact-container">

      <!-- left side — contact info -->
      <!-- replace the current .contact-info div with this -->
<div class="contact-info">

  <!-- illustration at top -->
  <div class="contact-illustration">
    <img src="/src/assets/contact.png" alt="contact illustration" />
  </div>

  <h3>Get in Touch</h3>
  <p>Have a question or feedback? We'd love to hear from you. Fill out the form and we'll get back to you as soon as possible.</p>

  <div class="info-items">
    <div class="info-item">
      <div class="info-icon">
        <font-awesome-icon icon="location-dot" />
      </div>
      <div class="info-text">
        <h4>Address</h4>
        <p>Kathmandu, Bagmati, Nepal</p>
      </div>
    </div>

    <div class="info-item">
      <div class="info-icon">
        <font-awesome-icon icon="envelope" />
      </div>
      <div class="info-text">
        <h4>Email</h4>
        <p>support@threadly.com</p>
      </div>
    </div>

    <div class="info-item">
      <div class="info-icon">
        <font-awesome-icon icon="phone" />
      </div>
      <div class="info-text">
        <h4>Phone</h4>
        <p>+977 98XXXXXXXX</p>
      </div>
    </div>
  </div>

  <div class="contact-socials">
    <a href="#"><font-awesome-icon :icon="['fab', 'instagram']" /></a>
    <a href="#"><font-awesome-icon :icon="['fab', 'facebook']" /></a>
    <a href="#"><font-awesome-icon :icon="['fab', 'twitter']" /></a>
    <a href="#"><font-awesome-icon :icon="['fab', 'github']" /></a>
  </div>

</div>

      <!-- right side — form -->
      <div class="contact-form">

        <!-- success message -->
        <div v-if="submitted" class="success-card">
          <font-awesome-icon icon="circle-check" class="success-icon" />
          <h3>Message Sent!</h3>
          <p>Thank you for reaching out. We'll get back to you soon.</p>
          <button @click="submitted = false">Send Another Message</button>
        </div>

        <div v-else>
          <h3>Send a Message</h3>

          <div class="form-group">
            <label>Full Name</label>
            <input
              v-model="name"
              type="text"
              placeholder="John Doe"
              :class="{ 'input-error': errors.name }"
            />
            <span class="error-msg" v-if="errors.name">{{ errors.name }}</span>
          </div>

          <div class="form-group">
            <label>Email</label>
            <input
              v-model="email"
              type="email"
              placeholder="john@email.com"
              :class="{ 'input-error': errors.email }"
            />
            <span class="error-msg" v-if="errors.email">{{ errors.email }}</span>
          </div>

          <div class="form-group">
            <label>Subject</label>
            <input
              v-model="subject"
              type="text"
              placeholder="Order inquiry, feedback..."
              :class="{ 'input-error': errors.subject }"
            />
            <span class="error-msg" v-if="errors.subject">{{ errors.subject }}</span>
          </div>

          <div class="form-group">
            <label>Message</label>
            <textarea
              v-model="message"
              placeholder="Write your message here..."
              rows="5"
              :class="{ 'input-error': errors.message }"
            ></textarea>
            <span class="error-msg" v-if="errors.message">{{ errors.message }}</span>
          </div>

          <button class="submit-btn" @click="onSubmit">
            <font-awesome-icon icon="paper-plane" />
            Send Message
          </button>
        </div>

      </div>

    </div>
  </div>
</template>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;
@use '@/styles/mixins.scss' as *;

.contact-page {
  padding: 60px 60px 80px;
  max-width: 1100px;
  margin: 0 auto;

  .contact-heading {
    text-align: center;
    margin-bottom: 50px;

    h2 {
      font-size: 36px;
      font-weight: 700;
      font-family: 'Poppins', sans-serif;
      color: $title-color;
      margin: 0;
      position: relative;
      display: inline-block;

      &::after {
        content: '';
        position: absolute;
        bottom: -10px;
        left: 50%;
        transform: translateX(-50%);
        width: 60px;
        height: 3px;
        background-color: $title-color;
        border-radius: 2px;
      }
    }
  }

  .contact-container {
    display: grid;
    grid-template-columns: 1fr 1.5fr;
    gap: 48px;
    align-items: start;
  }

  // Left — contact info
  .contact-info {
    background-image: url("/src/assets/wall.jpg");
    border-radius: 16px;
    padding: 40px;
    
    .contact-illustration {
  margin-bottom: 24px;
  border-radius: 12px;
  overflow: hidden;
    

  img {
    width: 100%;
    height: 220px;
    object-fit: contain;
    padding: 16px;
  }
}

    h3 {
      font-size: 22px;
      font-weight: 700;
      font-family: 'Poppins', sans-serif;
      margin: 0 0 16px;
      color: $button-color;
    }

    > p {
      font-size: 14px;
      line-height: 1.8;
      opacity: 0.8;
      margin: 0 0 32px;
    }

    .info-items {
      display: flex;
      flex-direction: column;
      gap: 24px;
      margin-bottom: 32px;

      .info-item {
        display: flex;
        align-items: flex-start;
        gap: 16px;

        .info-icon {
          width: 40px;
          height: 40px;
          background-color: rgba(255, 255, 255, 0.15);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          flex-shrink: 0;
        }

        .info-text {
          h4 {
            font-size: 14px;
            font-weight: 600;
            margin: 0 0 4px;
            color: $button-color;
          }

          p {
            font-size: 13px;
            opacity: 0.7;
            margin: 0;
          }
        }
      }
    }

    .contact-socials {
      display: flex;
      gap: 14px;

      a {
        width: 38px;
        height: 38px;
        background-color: rgba(255, 255, 255, 0.15);
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: $button-color;
        font-size: 16px;
        text-decoration: none;
        transition: 0.3s ease;

        &:hover {
          background-color: rgba(255, 255, 255, 0.3);
          transform: translateY(-2px);
        }
      }
    }
  }

  // Right — form
  .contact-form {
    background-color: $light-background;
    border-radius: 16px;
    padding: 40px;
    box-shadow: 0 2px 8px rgba(255, 255, 255, 0.06);

    h3 {
      font-size: 20px;
      font-weight: 700;
      font-family: 'Poppins', sans-serif;
      color: $title-color;
      margin: 0 0 24px;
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

      input, textarea {
        padding: 12px 16px;
        border: 1px solid rgba(0, 0, 0, 0.12);
        border-radius: 8px;
        font-size: 14px;
        font-family: 'Poppins', sans-serif;
        color: $title-color;
        background-color: white;
        outline: none;
        transition: border 0.3s ease;
        resize: none;

        &:focus {
          border-color: $title-color;
        }

        &::placeholder {
          color: rgba(0, 0, 0, 0.3);
        }

        &.input-error {
          border-color: red;
        }
      }

      .error-msg {
        font-size: 12px;
        color: red;
        font-weight: 500;
      }
    }

    .submit-btn {
      @include color-button;
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 8px;
    }

    // Success card
    .success-card {
      text-align: center;
      padding: 40px 20px;

      .success-icon {
        font-size: 56px;
        color: green;
        margin-bottom: 16px;
      }

      h3 {
        font-size: 22px;
        color: $title-color;
        margin: 0 0 8px;
      }

      p {
        font-size: 14px;
        color: $text-color;
        opacity: 0.7;
        margin: 0 0 24px;
      }

      button {
        @include line-button;
      }
    }
  }
}
</style>