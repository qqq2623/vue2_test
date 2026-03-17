<template>
        <div class="card">
            <div>
                <input type="text" v-model="name" placeholder="请输入姓名">
                <button @click="addPerson(name)">添加</button>
            </div>
            <div v-for="item in personList" :key="item.id">
                id:{{item.id}} - 姓名：{{item.name}}
            </div>

        </div>
</template>

<script>

import { mapState , mapActions} from 'vuex';

export default {
    data(){
        return {
            name : '',
        };
    },
    methods:{
        ...mapActions('personOptions' , {
            addPerson : 'addPerson',
        }),
        // addPerson(){
        //     // const person = {
        //     //     id : Date.now(),
        //     //     name : this.name,
        //     // };
        //     // this.personList.push(person);
        //     this.$store.dispatch('personOptions/addPerson' , this.name);
        //     this.name = '';
        // },
        // ...mapMutations({
        //     incr : 'incrCount',
        //     dncr : 'dncrCount',
        // }),
    },
    computed: {
        ...mapState('personOptions' , ['personList']),
    },
    mounted() {
        console.log("++" , this);
    }

}
</script>

<style scoped>
button {
    margin: 5px;
    padding: 10px 20px;
    background-color: #42b983;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 16px;
}
select{
    margin: 5px;
    padding: 10px 20px;
    background-color: #42b983;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 16px;
}

</style>