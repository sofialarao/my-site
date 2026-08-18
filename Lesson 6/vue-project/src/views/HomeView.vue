<script setup lang="ts">
import { ref, watch } from 'vue'

const isLightMode = ref(false)

watch(isLightMode, (lightMode) => {
  document.documentElement.dataset.theme = lightMode ? 'light' : 'dark'
})
</script>

<template>
  <main class="page-shell">
    <section class="links-card" aria-labelledby="profile-name">
      <button
        class="theme-toggle"
        type="button"
        :aria-label="isLightMode ? 'Switch to dark mode' : 'Switch to light mode'"
        :title="isLightMode ? 'Switch to dark mode' : 'Switch to light mode'"
        @click="isLightMode = !isLightMode"
      >
        <svg v-if="isLightMode" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3v2M12 19v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M3 12h2M19 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" /></svg>
        <svg v-else aria-hidden="true" viewBox="0 0 24 24"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" /></svg>
      </button>

      <div class="profile-photo" aria-label="Profile photo placeholder">SL</div>
      <p class="eyebrow">Independent designer</p>
      <h1 id="profile-name">Sofía Lara</h1>
      <p class="tagline">Digital experiences with clarity, character, and a little spark.</p>

      <nav class="link-list" aria-label="Social links">
        <a class="link-button" href="https://www.figma.com/proto/KavHEjlXpLE4CH82iws11U/2026-SOFIA-LARA---MY-PORTFOLIO---Case-Studies" target="_blank" rel="noreferrer">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 3h10v6H7zM7 9h5v6H7zM12 9h5v6h-5zM7 15h5v6H7z" /></svg>
          <span>Portfolio</span><span class="arrow" aria-hidden="true">↗</span>
        </a>
        <a class="link-button" href="https://linkedin.com/in/sofialarao" target="_blank" rel="noreferrer">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 8v11M5 5.5v.01M10 19v-6a4 4 0 0 1 8 0v6M10 8v11" /></svg>
          <span>LinkedIn</span><span class="arrow" aria-hidden="true">↗</span>
        </a>
        <a class="link-button" href="mailto:sofiasilo@gmail.com">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 6h16v12H4zM4 7l8 6 8-6" /></svg>
          <span>Email me</span><span class="arrow" aria-hidden="true">↗</span>
        </a>
      </nav>

      <footer>Made with coffee and curiosity</footer>
    </section>
  </main>
</template>
