import Vue from 'vue'
import App from './App.vue'
import Pubsub from 'pubsub-js'

import vueResource from 'vue-resource'

import store from './store'

Vue.config.productionTip = false;
Vue.use(vueResource);

new Vue({
  render: h => h(App),
  store,   //注册store    Vuex   千万不能大写   不识别
  beforeCreate() {
    Vue.prototype.$bus = this; //安装全局事件总线
    Vue.prototype.$pubsub = Pubsub
  }
}).$mount('#app')
