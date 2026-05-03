import Vue from 'vue'
import App from './App.vue'
import router from './router'
import './assets/app.css'
import { store } from './store/store'

Vue.config.productionTip = false

/* eslint-disable no-new */
new Vue({
  el: '#app',
  router,
  store,
  render: h => h(App)
})
