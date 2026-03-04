<template>
    <div>
    <button id="btn1" @click="isShow = !isShow">显示/隐藏</button>
     <!-- <button id="btn1" @click="todo">调用方法</button> -->
      <transition appear name="animate__animated animate__bounce" enter-active-class="animate__heartBeat" leave-active-class="animate__backOutUp" >
        <h1 v-show="isShow">
            Show组件
        </h1>
      </transition>

    </div>

</template>

<script>

import 'animate.css';
export default {
    data() {
        return {
            isShow: true
        }
    },
    methods: {
        todo: function() {
            console.log('show 组件的方法被调用了');
        }
    },

}
</script>

<style scoped>

h1{
    color: blue;
    background-color: rgb(24, 209, 70);
}

/* .v-enter , .v-{
    
} */

</style>