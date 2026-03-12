import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/main.css'

// Vuetify
import { vuetify } from './plugins/vuetify'
import 'vuetify/styles'           // estilos globais do Vuetify
import '@mdi/font/css/materialdesignicons.css' // ícones opcionais
import 'vuetify/lib/components/VApp/VApp.css' // garantir estilos específicos (às vezes necessário)


createApp(App)
    .use(router)
    .use(vuetify)
    .mount('#app')
