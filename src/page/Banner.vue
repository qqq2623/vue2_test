<template>
    <div class="router-container" id="app">
        <h1>Vue Router Demo2</h1>
        <div class="nav">
          <router-link to="/banner/banner2" active-class="router-link-active">Banner2</router-link>
        </div>
        <div class="content">
          <router-view></router-view>
        </div>
    </div>
</template>

<script>
export default {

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