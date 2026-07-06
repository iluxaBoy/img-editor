import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'

export default createVuetify({
  theme: {
    defaultTheme: 'dark',
    themes: {
      dark: {
        colors: {
          primary: '#4F46E5',
          secondary: '#64748B',
          background: '#0F172A',
          surface: '#1E293B',
        },
      },
      light: {
        colors: {
          primary: '#4F46E5',
          secondary: '#64748B',
          background: '#F8FAFC',
          surface: '#FFFFFF',
        },
      },
    },
  },
})
