<template>
  <div>
    <div class="d-flex align-center justify-space-between mb-6">
      <v-btn to="/" variant="text" size="large" class="font-weight-bold">
        <v-icon start icon="mdi-arrow-left" />
        Cambiar época
      </v-btn>

      <v-chip :color="epoca.color" variant="flat" size="large" class="text-white font-weight-bold">
        Reto {{ indiceReto + 1 }} de {{ epoca.retos.length }}
      </v-chip>
    </div>

    <v-card rounded="xl" elevation="3" class="pa-6 pa-md-8 mb-6">
      <div class="d-flex align-center mb-4">
        <v-avatar :color="epoca.color" size="56" class="mr-4">
          <v-icon icon="mdi-account-star" size="32" color="white" />
        </v-avatar>
        <div>
          <span class="text-overline font-weight-bold text-grey-darken-1">Tu guía histórico</span>
          <h3 class="text-h6 font-weight-bold">{{ epoca.guia }}</h3>
        </div>
      </div>

      <v-sheet color="blue-lighten-5" rounded="xl" class="pa-5 mb-6">
        <p class="text-h6 font-weight-regular text-grey-darken-4 mb-0" style="line-height: 1.6;">
          {{ retoActual.historia }}
        </p>
      </v-sheet>

      <h2 class="text-h5 font-weight-black mb-5">
        {{ retoActual.pregunta }}
      </h2>

      <div class="d-flex flex-column ga-4">
        <v-btn
          v-for="(opcion, index) in retoActual.opciones"
          :key="index"
          variant="outlined"
          color="primary"
          size="x-large"
          rounded="xl"
          class="text-none text-left justify-start py-6 px-6 h-auto"
          style="border-width: 2px;"
          @click="evaluarRespuesta(opcion)"
        >
          <v-avatar color="primary" size="36" class="mr-4 text-white font-weight-bold">
            {{ ['A', 'B', 'C'][index] }}
          </v-avatar>
          <span class="text-h6 font-weight-medium text-wrap text-grey-darken-4">
            {{ opcion.texto }}
          </span>
        </v-btn>
      </div>
    </v-card>

    <FeedbackModal
      :abierto="modal.abierto"
      :es-correcta="modal.esCorrecta"
      :mensaje="modal.mensaje"
      :gano-medalla="modal.ganoMedalla"
      :nombre-medalla="epoca.medallaNombre"
      @reintentar="modal.abierto = false"
      @continuar="avanzarReto"
    />
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useGameStore } from '~/stores/gameStore'

const router = useRouter()
const store = useGameStore()

const epoca = computed(() => store.epocaActual)
const indiceReto = ref(0)
const retoActual = computed(() => epoca.value.retos[indiceReto.value])

const modal = reactive({
  abierto: false,
  esCorrecta: false,
  mensaje: '',
  ganoMedalla: false,
})

function evaluarRespuesta(opcion) {
  modal.esCorrecta = opcion.correcta
  modal.mensaje = opcion.feedback

  if (opcion.correcta) {
    const yaTeniaMedalla = store.tieneMedalla(epoca.value.id)
    store.registrarAcierto(retoActual.value.id, epoca.value.id)
    modal.ganoMedalla = !yaTeniaMedalla && store.tieneMedalla(epoca.value.id)
  } else {
    modal.ganoMedalla = false
  }

  modal.abierto = true
}

function avanzarReto() {
  modal.abierto = false
  if (indiceReto.value < epoca.value.retos.length - 1) {
    indiceReto.value++
  } else {
    router.push('/logros')
  }
}
</script>