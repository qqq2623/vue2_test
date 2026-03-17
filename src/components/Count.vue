<template>
        <div class="card">
            <h1>相加的和：{{count}}</h1>
            <h1>相加的和+10(计算属性getters)：{{addData}}</h1>
            <h1>下方人数：{{personList.length}}</h1>
            <select v-model.number="n">
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
            </select>
            <button @click="incr(Number(n))">+</button>
            <button @click="dncr(Number(n))">-</button>
            <button @click="incrOdd(Number(n))">基数加</button>
            <button @click="incrWait(Number(n))">等一等再加</button>
        </div>
</template>

<script>

import { mapState , mapGetters , mapActions , mapMutations } from 'vuex';

export default {
    data(){
        return {
            n : 1,
        };
    },
    methods:{
        // incr(){
        //     // this.count += Number(this.n);
        //     this.$store.commit('incrCount' , Number(this.n));
        // },
        // dncr(){
        //     // this.count -= Number(this.n);
        //     this.$store.commit('dncrCount' , Number(this.n));
        // },
        // ... 把对象中的键名展开~
        ...mapMutations('countOptions' , {
            incr : 'incrCount',
            dncr : 'dncrCount',
        }),
        // incrOdd(){
        //     // if(this.count % 2 !== 0){
        //     //     this.count += Number(this.n);
        //     // }
        //     this.$store.dispatch('incrOddCount' , Number(this.n));
        // },
        // incrWait(){
        //     // setTimeout(() => {
        //     //     this.count += Number(this.n);
        //     // }, 1000);
        //     this.$store.dispatch('incrWaitCount' , Number(this.n));
        // }

        ...mapActions('countOptions' , {
            incrOdd : 'incrOddCount',
            incrWait : 'incrWaitCount',
        }),
    },
    computed: {
        // ...mapState(['count'])
        // count(){
        //     return this.$store.state.count;
        // },
        // addData(){
        //     return this.$store.getters.addData;
        // }

        ...mapState('countOptions' , ['count']),
        ...mapState('personOptions' , ['personList']),
        ...mapGetters('countOptions' , ['addData'])
    },
    // mounted() {
    //     console.log("++" , this);
    // }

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