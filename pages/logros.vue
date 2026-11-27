<template>
  <div>
    <v-card rounded="xl" elevation="2" class="pa-6 pa-md-8 mb-8 text-center">
      <v-icon icon="mdi-trophy-award" size="64" color="secondary" class="mb-2" />
      <h1 class="text-h3 font-weight-black text-primary mb-2">
        Sala de Logros
      </h1>
      <p class="text-h6 text-grey-darken-2">
        Has reunido <strong>{{ store.estrellas }}</strong> estrellas en tus viajes por la historia.
      </p>
    </v-card>

    <v-row class="mb-8">
      <v-col v-for="epoca in EPOCAS" :key="epoca.id" cols="12" md="6">
        <v-card
          rounded="xl"
          elevation="3"
          class="pa-6 text-center"
          :color="store.tieneMedalla(epoca.id) ? 'white' : 'grey-lighten-3'"
        >
          <v-avatar
            :color="store.tieneMedalla(epoca.id) ? 'secondary' : 'grey-lighten-1'"
            size="90"
            class="mb-4"
          >
            <v-icon
              :icon="store.tieneMedalla(epoca.id) ? epoca.medallaIcono : 'mdi-lock-outline'"
              size="48"
              :color="store.tieneMedalla(epoca.id) ? 'black' : 'white'"
            />
          </v-avatar>

          <h2 class="text-h5 font-weight-bold mb-1">
            {{ epoca.medallaNombre }}
          </h2>
          <p class="text-body-1 text-grey-darken-1 mb-4">
            Época: {{ epoca.titulo }}
          </p>

          <v-chip
            :color="store.tieneMedalla(epoca.id) ? 'success' : 'grey'"
            variant="flat"
            class="font-weight-bold"
          >
            {{ store.tieneMedalla(epoca.id) ? '¡Medalla Desbloqueada!' : 'Pendiente por completar' }}
          </v-chip>
        </v-card>
      </v-col>
    </v-row>

    <div class="d-flex flex-wrap justify-center ga-4">
      <v-btn to="/" color="primary" size="x-large" rounded="xl" class="font-weight-bold px-8">
        <v-icon start icon="mdi-compass" />
        Seguir viajando
      </v-btn>

      <v-btn
        variant="outlined"
        color="error"
        size="x-large"
        rounded="xl"
        class="font-weight-bold"
        @click="store.reiniciarJuego()"
      >
        <v-icon start icon="mdi-delete-sweep" />
        Reiniciar partida
      </v-btn>
    </div>
  </div>
</template>

<script setup>
import { EPOCAS } from '~/data/epocas'
import { useGameStore } from '~/stores/gameStore'

const store = useGameStore()
</script>