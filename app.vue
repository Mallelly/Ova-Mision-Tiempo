<template>
  <v-app>
    <v-app-bar color="primary" elevation="2" height="72">
      <v-container class="d-flex align-center justify-space-between pa-0 px-4">
        <NuxtLink to="/" class="text-decoration-none text-white d-flex align-center">
          <v-icon icon="mdi-compass-rose" size="36" class="mr-3" color="secondary" />
          <span class="text-h5 font-weight-black">Misión Tiempo</span>
        </NuxtLink>

        <div class="d-flex align-center ga-3">
          <v-chip color="secondary" variant="flat" size="large" class="font-weight-bold text-black">
            <v-icon start icon="mdi-star" />
            {{ store.estrellas }} Estrellas
          </v-chip>

          <v-btn
            to="/logros"
            variant="elevated"
            color="white"
            class="text-primary font-weight-bold"
            rounded="xl"
          >
            <v-icon start icon="mdi-trophy" color="secondary" />
            Logros
          </v-btn>
        </div>
      </v-container>
    </v-app-bar>

    <v-main class="bg-background">
      <v-container class="py-8" style="max-width: 960px;">
        <NuxtPage />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { onMounted } from 'vue'
import { useGameStore } from '~/stores/gameStore'

const store = useGameStore()

onMounted(() => {
  store.cargarProgreso()
})
</script>