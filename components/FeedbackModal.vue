<template>
  <v-dialog :model-value="abierto" max-width="520" persistent>
    <v-card rounded="xl" class="pa-4 text-center" elevation="8">
      <v-avatar
        :color="esCorrecta ? 'success' : 'warning'"
        size="84"
        class="mx-auto mt-2 mb-4"
      >
        <v-icon
          :icon="esCorrecta ? 'mdi-star-face' : 'mdi-lightbulb-on-outline'"
          size="50"
          color="white"
        />
      </v-avatar>

      <v-card-title class="text-h4 font-weight-black text-wrap">
        {{ esCorrecta ? '¡Misión Cumplida!' : '¡Buen intento!' }}
      </v-card-title>

      <v-card-text class="text-h6 font-weight-regular text-grey-darken-3 mt-2">
        {{ mensaje }}
      </v-card-text>

      <v-alert
        v-if="esCorrecta && ganoMedalla"
        color="secondary"
        variant="tonal"
        class="my-3 text-left font-weight-bold"
        rounded="lg"
        icon="mdi-medal"
      >
        ¡Desbloqueaste la medalla: {{ nombreMedalla }}!
      </v-alert>

      <v-card-actions class="justify-center mt-4">
        <v-btn
          v-if="esCorrecta"
          color="success"
          size="x-large"
          rounded="xl"
          variant="flat"
          class="px-8 font-weight-bold"
          @click="$emit('continuar')"
        >
          Continuar aventura
          <v-icon end icon="mdi-arrow-right" />
        </v-btn>

        <v-btn
          v-else
          color="warning"
          size="x-large"
          rounded="xl"
          variant="flat"
          class="px-8 font-weight-bold text-white"
          @click="$emit('reintentar')"
        >
          <v-icon start icon="mdi-refresh" />
          Intentar de nuevo
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
defineProps({
  abierto: Boolean,
  esCorrecta: Boolean,
  mensaje: String,
  ganoMedalla: Boolean,
  nombreMedalla: String,
})

defineEmits(['continuar', 'reintentar'])
</script>