// import { name } from 'pubsub-js';
import Vue from 'vue';
import Vuex from 'vuex';


Vue.use(Vuex);


const countOptions = {
    namespaced : true,
    state : {
        count : 0,
    },
    getters : {
        addData(state){
            return state.count + 10;
        }
    },

    mutations : {
        incrCount(state , step){
            state.count += step;
        },
        dncrCount(state , step){
            state.count -= step;
        }  
    },
    actions : {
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
    }
}

const personOptions = {
    namespaced : true,
    state : {
        personList : [],        
    },
    mutations : {
        addPerson(state , person){
            state.personList.unshift(person);
        }
    },
    actions : {
        addPerson(context , value){
            const person = {
                id : Date.now(),
                name : value,
            };
            context.commit('addPerson' , person);
            console.log(context);
            context.state.name = '';
        }
    }
}




// //准备state对象 —— 保存具体的数据
// const state = {
//     count : 0,
//     personList : [],
// };
// //准备mutations对象 —— 实际修改state中的数据
// const mutations = {
//     incrCount(state , step){
//         state.count += step;
//     },
//     dncrCount(state , step){
//         state.count -= step;
//     },
//     addPerson(state , person){
//         state.personList.unshift(person);
//     }
// };
//准备actions对象 —— 响应组件中用户的动作
// const actions = {
//     incrCount(context , step){
//         context.commit('incrCount' , step);
//     },
//     dncrCount(context , step){
//         context.commit('dncrCount' , step);
//     },
//     incrOddCount(context , step){
//         if(context.state.count % 2 !== 0){
//             context.commit('incrCount' , step);
//         }
//     },
//     incrWaitCount(context , step){
//         setTimeout(() => {
//             context.commit('incrCount' , step);
//         }, 1000);
//     }
// };
// const getters = {
//     addData(state){
//         return state.count + 10;
//     }
// };



export default new Vuex.Store({
    modules : {countOptions , personOptions}
});
