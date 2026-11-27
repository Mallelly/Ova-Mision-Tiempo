import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

export default defineNuxtPlugin((app) => {
  const vuetify = createVuetify({
    components,
    directives,
    theme: {
      defaultTheme: 'misionTheme',
      themes: {
        misionTheme: {
          dark: false,
          colors: {
            background: '#F4F7FB',
            surface: '#FFFFFF',
            primary: '#1565C0',
            secondary: '#FFB300',
            success: '#2E7D32',
            warning: '#EF6C00',
            info: '#0288D1',
          },
        },
      },
    },
  })
  app.vueApp.use(vuetify)
})