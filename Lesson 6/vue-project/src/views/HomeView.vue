<template>
  <v-container class="fill-height py-8" aria-label="Profile links">
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="6" lg="5">
        <v-card class="pa-8 text-center" elevation="8" rounded="xl">
          <v-avatar class="mb-5" color="primary" size="112" aria-label="Profile photo placeholder">
            <span class="text-h4 font-weight-bold">SL</span>
          </v-avatar>
          <p class="text-overline text-primary mb-1">Independent designer</p>
          <h1 id="profile-name" class="text-h2 font-weight-bold">Sofía Lara</h1>
          <p class="text-body-1 text-medium-emphasis mx-auto my-5" style="max-width: 310px">
            Digital experiences with clarity, character, and a little spark.
          </p>

          <nav class="d-flex flex-column ga-3" aria-label="Social links">
            <v-btn
              block
              size="large"
              variant="outlined"
              href="https://www.figma.com/proto/KavHEjlXpLE4CH82iws11U/2026-SOFIA-LARA---MY-PORTFOLIO---Case-Studies"
              target="_blank"
              rel="noreferrer"
              prepend-icon="mdi-palette-outline"
              append-icon="mdi-open-in-new"
            >Portfolio</v-btn>
            <v-btn
              block
              size="large"
              variant="outlined"
              href="https://linkedin.com/in/sofialarao"
              target="_blank"
              rel="noreferrer"
              prepend-icon="mdi-linkedin"
              append-icon="mdi-open-in-new"
            >LinkedIn</v-btn>
            <v-btn
              block
              size="large"
              variant="outlined"
              href="mailto:sofiasilo@gmail.com"
              prepend-icon="mdi-email-outline"
              append-icon="mdi-open-in-new"
            >Email me</v-btn>
          </nav>

          <p class="text-caption text-medium-emphasis mt-7 mb-0">Made with coffee and curiosity</p>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>
