<script setup lang="ts">
import { useTheme } from 'vuetify'

const theme = useTheme()

const isLightMode = () => theme.global.name.value === 'light'
const toggleTheme = () => {
  theme.global.name.value = isLightMode() ? 'dark' : 'light'
}
</script>

<template>
  <v-app>
    <v-app-bar flat color="transparent" class="px-4">
      <v-spacer />
      <v-btn-toggle mandatory variant="outlined" divided aria-label="Main navigation">
        <v-btn to="/" value="home">Home</v-btn>
        <v-btn to="/about" value="about">About</v-btn>
      </v-btn-toggle>
      <v-btn
        class="ml-3"
        :icon="isLightMode() ? 'mdi-weather-night' : 'mdi-weather-sunny'"
        :aria-label="isLightMode() ? 'Switch to dark mode' : 'Switch to light mode'"
        :title="isLightMode() ? 'Switch to dark mode' : 'Switch to light mode'"
        variant="outlined"
        @click="toggleTheme"
      />
    </v-app-bar>
    <v-main>
    <RouterView />
    </v-main>
  </v-app>
</template>
