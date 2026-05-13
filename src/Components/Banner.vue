<!-- src/Components/Banner.vue -->
<template>
  <section class="banner">
    <div class="banner-content">
      <p class="banner-tag">New Collection 2026</p>
      <h1 class="banner-title">Dress the way <br /> you want to feel</h1>
      <p class="banner-subtitle">Curated fashion for the modern wardrobe</p>
      <div class="banner-buttons">
        <RouterLink to="/women" class="btn-primary">Shop Women</RouterLink>
        <RouterLink to="/men" class="btn-secondary">Shop Men</RouterLink>
      </div>
    </div>

    <div class="banner-image">
      <div class="image-placeholder">
        <img src="@/assets/f2.png" alt="fashion">
      </div>
    </div>

  </section>
</template>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;
@use '@/styles/mixins.scss' as *;

.banner {
  background-image: url('@/assets/bg2.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  padding: 80px 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 500px;
  

  .banner-content {
    max-width: 550px;

    .banner-tag {
      font-size: 12px;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: $title-color;
      font-weight: 600;
      margin: 0 0 16px;
    }

    .banner-title {
      font-size: 52px;
      font-weight: 700;
      font-family: 'Poppins', sans-serif;
      color: $button-color;
      line-height: 1.15;
      margin: 0 0 16px;
    }

    .banner-subtitle {
      font-size: 16px;
      color: $text-color;
      opacity: 0.7;
      margin: 0 0 36px;
    }

    .banner-buttons {
      display: flex;
      gap: 16px;

      .btn-primary {
        @include color-button;
        text-decoration: none;
      }

      .btn-secondary {
        @include line-button;
        text-decoration: none;
      }
    }
  }

  .banner-image {
    .image-placeholder {
  width: 800px;
  height: 335px;
 
  border-radius: 16px;
  overflow: hidden; // 👈 clips image to rounded corners
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;      // 👈 add this
    height: 100%;     // 👈 add this
    object-fit: cover;
  }
}
  }
}
</style>