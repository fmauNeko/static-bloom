import { createApp } from 'vue'
import App from './App.vue'
import { ready } from './open77'
import './style.css'

createApp(App).mount('#app')
// App registers its Open77.on listeners while it sets up, so Lua's first page:send is never missed.
ready()
