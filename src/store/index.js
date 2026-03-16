import Vue from 'vue';
import Vuex from 'vuex';


Vue.use(Vuex);

//准备state对象 —— 保存具体的数据
const state = {
    count : 0,
};
//准备mutations对象 —— 实际修改state中的数据
const mutations = {
    incrCount(state , step){
        state.count += step;
    },
    dncrCount(state , step){
        state.count -= step;
    }
};
//准备actions对象 —— 响应组件中用户的动作
const actions = {
    incrCount(context , step){
        context.commit('incrCount' , step);
    },
    dncrCount(context , step){
        context.commit('dncrCount' , step);
    },
    incrOddCount(context , step){
        if(context.state.count % 2 !== 0){
            context.commit('incrCount' , step);
        }
    },
    incrWaitCount(context , step){
        setTimeout(() => {
            context.commit('incrCount' , step);
        }, 1000);
    }
};
// const getters = {};



export default new Vuex.Store({
    state,
    mutations,
    actions,
    // getters
});
