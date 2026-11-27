<template>
  <div>
    <v-card color="white" rounded="xl" elevation="2" class="pa-6 pa-md-8 mb-8 text-center">
      <h1 class="text-h3 font-weight-black text-primary mb-3">
        ¿A qué época viajamos hoy?
      </h1>
      <p class="text-h6 text-grey-darken-2 mx-auto" style="max-width: 620px;">
        Elige un destino en la máquina del tiempo, resuelve los retos con tu guía y colecciona todas las medallas.
      </p>
    </v-card>

    <v-row>
      <v-col v-for="epoca in EPOCAS" :key="epoca.id" cols="12" md="6">
        <v-card
          rounded="xl"
          elevation="4"
          class="h-100 d-flex flex-column justify-space-between pa-4"
          :style="{ borderTop: `8px solid ${epoca.color}` }"
        >
          <div>
            <div class="d-flex justify-space-between align-center mb-4">
              <v-avatar :color="epoca.color" size="64">
                <v-icon :icon="epoca.icono" size="36" color="white" />
              </v-avatar>

              <v-chip
                v-if="store.tieneMedalla(epoca.id)"
                color="success"
                variant="flat"
                size="large"
                class="font-weight-bold"
              >
                <v-icon start icon="mdi-check-decagram" />
                Completada
              </v-chip>
            </div>

            <h2 class="text-h4 font-weight-bold mb-2">{{ epoca.titulo }}</h2>
            <p class="text-body-1 text-grey-darken-2 mb-4">{{ epoca.subtitulo }}</p>
          </div>

          <v-btn
            :color="epoca.color"
            size="x-large"
            block
            rounded="xl"
            class="text-white font-weight-bold py-6"
            @click="iniciarViaje(epoca.id)"
          >
            <v-icon start icon="mdi-rocket-launch" />
            Viajar ahora
          </v-btn>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { EPOCAS } from '~/data/epocas'
import { useGameStore } from '~/stores/gameStore'

const router = useRouter()
const store = useGameStore()

function iniciarViaje(epocaId) {
  store.seleccionarEpoca(epocaId)
  router.push('/juego')
}
</script>