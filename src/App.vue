<template>
  <div id="app">
    <div class="todo-container">
      <h1>Vue案例 : {{ title }}</h1>
      <div class="todo-wrap">
        <!-- ：传递数据 -->
        <Header :MyHeader="todos"></Header>       
        <List :MyList="todos"></List>
        <Footer :MyFooter="todos"></Footer>
        <!-- 绑定方法 -->
        <Customize @customize='customize'></Customize>
        <Customize2 ref='customize2'></Customize2>
        <Customize3 ref='customize3'></Customize3>
      </div>
      <div>
        <!-- <Show></Show> -->
         br>
        <Axios></Axios>
      </div>
    </div>
  </div>
</template>

<script>
// import HelloWorld from './components/Hello

import Header from './components/Header';
import List from './components/List';
import Footer from './components/Footer';
import Customize from './components/Customize';
import Customize2 from './components/Customize2';
import Customize3 from './components/Customize3';

import Axios from './components/Axios';


export default {
  name: 'App',
  data() {
    return {
      todos : localStorage.getItem('todos') ? JSON.parse(localStorage.getItem('todos')) : [],
      title: ''
    };
  },
  components: {
    Header,List,Footer,Customize,Customize2,Customize3
    ,Axios
  },
  methods: {
    deteleTodo(id) {
      if(confirm('你确定要删除吗？')){
        this.todos = this.todos.filter(item => item.id !== id);
      }
    },
    deleteAllMsg() {
       if(confirm('你确定要删除吗？')){
          this.todos = this.todos.filter(item => !item.done);
       }
    },
    customize(value) {
      console.log(value);
      this.title = value;
    },
  },
  watch: {
    todos: {
      handler(newVal) {
        localStorage.setItem('todos', JSON.stringify(newVal));
      },
      deep: true
    }
  },

  mounted() {
      // 加载的时候绑定
        this.$refs.customize2.$on('customize2event' ,(value)  => {
               this.title = value;
        });

        // 只加载一次的事件监听，可以使用 $once 方法来绑定事件，这样事件只会被触发一次，之后就会自动解绑。
        this.$refs.customize3.$once('customize2event' ,(value)  => {
               this.title = value;
        });

        this.$bus.$on('deteleTodo' , this.deteleTodo);
        this.$bus.$on('deleteAllMsg' , this.deleteAllMsg);

        this.$pubsub.subscribe('hello' , function(name , data){
          console.log("发布订阅模式" ,name , data);
        });
    }
}

// console.log(vm.todos);


</script>

<style>
body {
  background: #fff;
}

.btn {
  display: inline-block;
  padding: 4px 12px;
  margin-bottom: 0;
  font-size: 14px;
  line-height: 20px;
  text-align: center;
  vertical-align: middle;
  cursor: pointer;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 1px 2px rgba(0, 0, 0, 0.05);
  border-radius: 4px;
}

.btn-danger {
  color: #fff;
  background-color: #da4f49;
  border: 1px solid #bd362f;
}

.btn-edit {
  color: #fff;
  background-color: gray;
  border: 1px solid #bd362f;
  margin-right:10px;
}

.input-edit {
  height: 24px;
  line-height: 24px;
  font-size: 14px;
  padding: 0 5px;
  margin-left: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.btn-danger:hover {
  color: #fff;
  background-color: #bd362f;
}

.btn:focus {
  outline: none;
}

.todo-container {
  width: 600px;
  margin: 0 auto;
}
.todo-container .todo-wrap {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
}
</style>
