export const myMixin = {
        methods: {
        submit() {
            this.$emit('customize2event', '这是自定义事件传递的参数+混入');
        },
        unbind() {
            this.$off('customize2event');   
        }
    }
}