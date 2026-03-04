import Vue from 'vue'
import App from './App.vue'
import Pubsub from 'pubsub-js'

Vue.config.productionTip = false;

new Vue({
  render: h => h(App),
  beforeCreate() {
    Vue.prototype.$bus = this; //安装全局事件总线
    Vue.prototype.$pubsub = Pubsub
  }
}).$mount('#app')
