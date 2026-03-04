<template>
    <div>
        <h2 class="title">Axios组件</h2>

        <button id="btn1" @click="sendAjax">发送请求</button>
          <transition-group appear name="animate__animated animate__bounce" enter-active-class="animate__jello" leave-active-class="animate__backOutUp">
            <ul class="todo-main" v-for="item in this.MyList" :key="item.id" :item="item">
            <li>
                <label>
                    <span>{{item.questiondetail}}</span>
                </label>
            </li>
            </ul>
        </transition-group>
    </div>

</template>

<script>

import axios from 'axios';
import 'animate.css';
export default {
    data(){
        return {
            MyList: []
        }
    },
    methods: {
        sendAjax: function() {
            axios.get('http://localhost:8080/api/user/getQuestionList?type=2')
                .then(response => {
                    // console.log(response.data);
                    if(response.data.code === 1) {
                        this.MyList = response.data.data;
                    }
                })
                .catch(error => {
                    console.error('Error fetching data:', error);
                });
        }
    },

}
</script>

<style scoped>
    .todo-main {
    margin-left: 0px;
    border: 1px solid #ddd;
    border-radius: 2px;
    padding: 0px;
    }
</style>
