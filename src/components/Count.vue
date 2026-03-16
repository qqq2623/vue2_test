<template>
        <div class="card">
            <h1>相加的和：{{$store.state.count}}</h1>
            <select v-model="n">
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
            </select>
            <button @click="incr">+</button>
            <button @click="dncr">-</button>
            <button @click="incrOdd">基数加</button>
            <button @click="incrWait">等一等再加</button>
        </div>
</template>

<script>
export default {
    data(){
        return {
            n : 1,
        };
    },
    methods:{
        incr(){
            // this.count += Number(this.n);
            this.$store.commit('incrCount' , Number(this.n));
        },
        dncr(){
            // this.count -= Number(this.n);
            this.$store.commit('dncrCount' , Number(this.n));
        },
        incrOdd(){
            // if(this.count % 2 !== 0){
            //     this.count += Number(this.n);
            // }
            this.$store.dispatch('incrOddCount' , Number(this.n));
        },
        incrWait(){
            // setTimeout(() => {
            //     this.count += Number(this.n);
            // }, 1000);
            this.$store.dispatch('incrWaitCount' , Number(this.n));
        }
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