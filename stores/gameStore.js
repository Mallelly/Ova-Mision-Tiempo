import { defineStore } from 'pinia'
import { EPOCAS } from '~/data/epocas'

export const useGameStore = defineStore('game', {
  state: () => ({
    estrellas: 0,
    retosCompletados: [],
    medallasObtenidas: [],
    epocaActualId: null,
  }),

  getters: {
    epocaActual: (state) => {
      return EPOCAS.find((e) => e.id === state.epocaActualId) || EPOCAS[0]
    },
    tieneMedalla: (state) => (epocaId) => {
      return state.medallasObtenidas.includes(epocaId)
    },
    esRetoCompletado: (state) => (retoId) => {
      return state.retosCompletados.includes(retoId)
    }
  },

  actions: {
    seleccionarEpoca(epocaId) {
      this.epocaActualId = epocaId
      this.guardarProgreso()
    },

    registrarAcierto(retoId, epocaId) {
      if (!this.retosCompletados.includes(retoId)) {
        this.retosCompletados.push(retoId)
        this.estrellas += 1
      }

      const epoca = EPOCAS.find((e) => e.id === epocaId)
      if (epoca) {
        const todosSuperados = epoca.retos.every((r) =>
          this.retosCompletados.includes(r.id)
        )
        if (todosSuperados && !this.medallasObtenidas.includes(epocaId)) {
          this.medallasObtenidas.push(epocaId)
        }
      }

      this.guardarProgreso()
    },

    guardarProgreso() {
      if (import.meta.client) {
        localStorage.setItem(
          'mision_tiempo_save',
          JSON.stringify({
            estrellas: this.estrellas,
            retosCompletados: this.retosCompletados,
            medallasObtenidas: this.medallasObtenidas,
            epocaActualId: this.epocaActualId,
          })
        )
      }
    },

    cargarProgreso() {
      if (import.meta.client) {
        const guardado = localStorage.getItem('mision_tiempo_save')
        if (guardado) {
          const datos = JSON.parse(guardado)
          this.estrellas = datos.estrellas || 0
          this.retosCompletados = datos.retosCompletados || []
          this.medallasObtenidas = datos.medallasObtenidas || []
          this.epocaActualId = datos.epocaActualId || null
        }
      }
    },

    reiniciarJuego() {
      this.estrellas = 0
      this.retosCompletados = []
      this.medallasObtenidas = []
      this.epocaActualId = null
      if (import.meta.client) {
        localStorage.removeItem('mision_tiempo_save')
      }
    }
  }
})