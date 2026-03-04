<template>
    <div class="todo-header">
        <input type="text" placeholder="请输入你的任务名称，按回车键确认" @keyup.enter="addObj"/>
    </div>
</template>

<script>
export default {
    props: {
        MyHeader: {
            type: Array,
            required: true
        }
    },
    methods: {
        addObj(e) {
            // console.log(e.target.value);
            const name = e.target.value.trim();
            if (name.length === 0) {
                alert('输入不能为空');
                return;
            }
            // 生成一个新的todo对象
            const newTodo = {
                id: Date.now(),
                name: name,
                done: false
            };
            // 触发自定义事件，通知父组件添加todo
            // 清空输入框
            this.MyHeader.unshift(newTodo);
            e.target.value = '';
        }
    }
}

</script>

<style scoped>
    .todo-header input {
    width: 560px;
    height: 28px;
    font-size: 14px;
    border: 1px solid #ccc;
    border-radius: 4px;
    padding: 4px 7px;
    }

    .todo-header input:focus {
    outline: none;
    border-color: rgba(82, 168, 236, 0.8);
    box-shadow: inset 0 1px 1px rgba(0, 0, 0, 0.075), 0 0 8px rgba(82, 168, 236, 0.6);
    }
</style>