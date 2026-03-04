<template lang="">
    <div>
        <button @click='submit'>点击展示自定义事件</button>
    </div>
</template>
<script>
export default {
    methods: {
        submit() {
            this.$emit('customize', '这是自定义事件传递的参数');
            this.$pubsub.publish("hello" , 666666666);
        }
    }
}
</script>
<style scoped>

</style>
    