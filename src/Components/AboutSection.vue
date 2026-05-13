<!-- src/Components/AboutSection.vue -->
<template>
  <section class="about-section">

    <div class="about-heading">
      <h2>About Us</h2>
    </div>

    <div class="about-container">
      <div class="about-image">
        <div class="image-placeholder">
          <img src="/src/assets/professional.webp" alt="About Us">
        </div>
      </div>

      <div class="about-content">
        <p class="about-tag">Who We Are</p>
        <h2 class="about-title">Fashion that tells <br /> your story</h2>
        <p class="about-description">
          We are Threadly — a passionate team of fashion lovers dedicated to bringing
          you the finest clothing from around the world. Our curated collections
          are designed for the modern wardrobe — timeless, elegant, and effortlessly stylish.
        </p>

        <div class="about-stats">
          <div class="stat">
            <h3>500+</h3>
            <p>Products</p>
          </div>
          <div class="stat">
            <h3>10k+</h3>
            <p>Happy Customers</p>
          </div>
          <div class="stat">
            <h3>50+</h3>
            <p>Brands</p>
          </div>
        </div>

        <RouterLink to="/contact" class="btn-primary">Get in Touch</RouterLink>
      </div>
    </div>

  </section>
</template>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;
@use '@/styles/mixins.scss' as *;

.about-section {
  padding: 80px 60px;
  background-color: $light-background;

  .about-heading {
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

      // underline decoration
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

  .about-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    align-items: center;

    .about-image {
      .image-placeholder {
        width: 100%;
        height: 555px;
        background-color: darken($light-background, 5%);
        border-radius: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 120px;
        img{
          object-fit: cover;
          height: 100%;
          width: 100%;
        }
      }
    }

    .about-content {
      display: flex;
      flex-direction: column;
      gap: 20px;

      .about-tag {
        font-size: 12px;
        letter-spacing: 0.15em;
        text-transform: uppercase;
        color: $title-color;
        font-weight: 600;
        margin: 0;
      }

      .about-title {
        font-size: 38px;
        font-weight: 700;
        font-family: 'Poppins', sans-serif;
        color: $title-color;
        line-height: 1.2;
        margin: 0;
      }

      .about-description {
        font-size: 15px;
        color: $text-color;
        line-height: 1.8;
        opacity: 0.8;
        margin: 0;
      }

      .about-stats {
        display: flex;
        gap: 40px;
        margin: 8px 0;

        .stat {
          h3 {
            font-size: 28px;
            font-weight: 700;
            font-family: 'Poppins', sans-serif;
            color: $title-color;
            margin: 0 0 4px;
          }

          p {
            font-size: 13px;
            color: $text-color;
            opacity: 0.6;
            margin: 0;
          }
        }
      }

      .btn-primary {
        @include color-button;
        text-decoration: none;
        width: fit-content;
      }
    }
  }
}
</style>