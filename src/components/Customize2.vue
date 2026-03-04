<template lang="">
    <div id="customize2">
        <button @click='submit'>点击展示自定义事件2</button>
          <button @click='unbind'>取消自定义事件2</button>
    </div>
</template>
<script>
// 混入（Mixins）是 Vue.js 中的一种代码复用机制。它允许你将组件中可复用的功能提取到一个独立的对象中，然后在多个组件中使用这个对象，从而实现代码的共享和复用。
// 混入对象可以包含任意组件选项，例如 data、methods、生命周期钩子等。当组件使用混入时，混入对象中的选项将被“混合”到组件的选项中。如果组件和混入对象中有同名的选项，组件的选项将优先于混入对象的选项。
import { myMixin } from '../mixin/mixin.js';
export default {
    mixins: [myMixin],
    // methods: {
    //     submit() {
    //         this.$emit('customize2event', '这是自定义事件传递的参数2');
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
    