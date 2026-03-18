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
         <br>
        <Axios></Axios>
      </div>
      <div class="container">
        <Solt :data="Category1">
              <ul class="list-bullet">
                  <li v-for="item in Category1.data" :key="item">{{item}}</li>
              </ul>
        </Solt>
        <Solt :data="Category2">
              <ul class="list-bullet" slot="center">
                  <li v-for="item in Category2.data" :key="item">{{item}}</li>
              </ul>
        </Solt>
        <Solt :data="Category3">
          <template  scope="{game}" slot="center">
            <!-- {{game}} -->
              <ul class="list-bullet">
                  <li v-for="item in game" :key="item">{{item}}</li>
              </ul>
          </template>
        </Solt>
      </div> 
      <br>
      <Count></Count>     
      <hr>
      <Person></Person>
      <!-- 从现在开始是路由管理 -->

      <div class="router-container" id="app">
        <h1>Vue Router Demo</h1>
        <div class="nav">
          <router-link to="/axios" active-class="router-link-active">Axios</router-link>
          <router-link to="/count" active-class="router-link-active">Count</router-link>
          <router-link to="/person" active-class="router-link-active">Person</router-link>
          <router-link to="/banner" active-class="router-link-active">Banner</router-link>
        </div>
        <div class="content">
          <router-view></router-view>
        </div>
      </div>
      <!-- 路由管理结束 -->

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

import Solt from './components/Solt';
import Count from './components/Count';
import Person from './components/Person'; 




export default {
  name: 'App',
  data() {
    return {
      todos : localStorage.getItem('todos') ? JSON.parse(localStorage.getItem('todos')) : [],
      title: '',

      Category1:{ name: "游戏分类" ,data:['游戏1','游戏2','游戏3']},
      Category2:{ name: "电影分类" ,data:['电影1','电影2','电影3']},
      Category3:{ name: "音乐分类" ,data:['音乐1','音乐2','音乐3']},
    };
  },
  components: {
    Header,List,Footer,Customize,Customize2,Customize3
    ,Axios,Solt,Count,Person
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

        console.log("APP" , this);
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

.container {
    display: flex;
    gap: 30px;
    flex-wrap: wrap;
    justify-content: center;
    max-width: 1200px;
}


    /* 导航样式 */
    .nav {
      display: flex;
      gap: 10px;
      margin-bottom: 30px;
    }
    .nav a {
      text-decoration: none;
      padding: 10px 15px;
      border-radius: 4px;
      transition: all 0.3s ease;
    }
    .router-link-active {
      background-color: #4285f4;
      color: white;
    }
    .nav a.router-link-active:hover {
      background-color: #3367d6;
    }
    .nav a:hover:not(.router-link-active) {
      background-color: #e0e0e0;
    }

    /* 内容区域样式 */
    .content {
      padding: 20px;
      background-color: white;
      border-radius: 4px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .router-container {
      max-width: 800px;
      margin: 0 auto;
      font-family: 'Arial', sans-serif;
      margin: 0;
      padding: 20px;
      background-color: #f5f5f5;
    }
</style>
