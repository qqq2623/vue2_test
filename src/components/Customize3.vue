<template lang="">
    <div id="customize2">
        <button @click='submit'>点击展示自定义事件3</button>
          <button @click='unbind'>取消自定义事3</button>
    </div>
</template>
<script>
    import { myMixin } from '../mixin/mixin.js';
    export default {
        mixins: [myMixin],
        // methods: {
        //     submit() {
        //         this.$emit('customize2event', '这是自定义事件传递的参数1111111111');
        //     },
        //     unbind() {
        //         this.$off('customize2event');   
        //     }
        // }
    }
</script>
<style scoped>

#customize2{
    margin-top: 20px;
}

</style>
    