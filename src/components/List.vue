<template>
        <ul class="todo-main">
            <Item v-for="todo in this.MyList" :key="todo.id" :item="todo"></Item>
        </ul>
</template>

<script>
import Item from './Item.vue';
const vc = {
    props: {
        MyList: {
            type: Array,
            required: true
        },
    },
    components: {
        Item
    }
}

// console.log(vc);

export default vc;
</script>

<style  scoped>
    .todo-main {
    margin-left: 0px;
    border: 1px solid #ddd;
    border-radius: 2px;
    padding: 0px;
    }

    .todo-empty {
    height: 40px;
    line-height: 40px;
    border: 1px solid #ddd;
    border-radius: 2px;
    padding-left: 5px;
    margin-top: 10px;
    }
</style>
