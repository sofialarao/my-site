<script setup lang="ts">
import { ref, watch } from 'vue'

const isLightMode = ref(false)

watch(isLightMode, (lightMode) => {
  document.documentElement.dataset.theme = lightMode ? 'light' : 'dark'
})
</script>

<template>
  <div class="app-frame">
    <header class="site-header">
      <nav class="tab-nav" aria-label="Main navigation">
        <RouterLink to="/" exact-active-class="tab-active">Home</RouterLink>
        <RouterLink to="/about" exact-active-class="tab-active">About</RouterLink>
      </nav>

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
    </header>

    <RouterView />
  </div>
</template>
