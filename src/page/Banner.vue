<template>
    <div class="router-container" id="app">
        <h1>Vue Router Demo2</h1>
         <button @click="goBack">返回</button>
         <button @click="goForward">前进</button>
         <button @click="goHome">首页</button>
         <!-- <button @click="goBanner2">Banner2</button> -->
         <button @click="goBanner2">Banner2 with Params</button>
         <br><br>
        <div class="nav">
          <router-link v-for="item in list" :key="item.id" :to="{ name: 'banner2' , params: { id: item.id , name: item.name} }" active-class="router-link-active">{{ item.name }}</router-link>
        </div>
        <div class="content">
          <keep-alive include="Banner2">
            <router-view></router-view> 
          </keep-alive>
        </div>
    </div>
</template>

<script>
import List from '@/components/List.vue';

export default {
  name: 'Banner',
  data() {
    return {
      title: 'Vue Router Demo2',
      list:[
        {
          id: 1001,
          name: '张三'
        },
        {
          id: 1002,
          name: '李四'
        }
      ]
    };
  },
  methods: {
    goBack() {
      this.$router.go(-1);
    },
    goForward() {
      this.$router.go(1);
    },
    goHome() {
      this.$router.push('/');
    },
    goBanner2() {
      this.$router.push({ name: 'banner2' , params: { id: 1003 , name: '王五' } }).catch(err => {
        console.error('导航到Banner2 with Params重复点击:', err);
      });
    },
    // goBanner2WithParams() {
    //   this.$router.push({ name: 'banner2', params: { id: 1003, name: '王五' } });
    // }
  }

}
</script>

<style scoped>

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