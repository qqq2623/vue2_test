<template>
  <div class="todo-footer" v-show="totalNumber">
    <label>
      <input type="checkbox" v-model="checkedAll"/>
    </label>
    <span>
      <span>已完成{{ checkedNumber }}</span> / 全部{{ totalNumber }}
    </span>
    <button class="btn btn-danger" @click="footerDeleteAllMsg()">清除已完成任务</button>
  </div>
</template>

<script>
export default {
  name: 'Footer',
  props: {
    MyFooter: {
      type: Array,
      required: true
    },
    // deleteAllMsg: {
    //   type: Function,
    //   required: true
    // }
  },
  computed: {
    // 可以在这里计算已完成和全部任务的数量
    totalNumber() {
      return this.MyFooter.length;
    },
    checkedAll: {
      get() {
        // return this.MyFooter.every(item => item.done);
        //“every 就是数组的‘全员体检’，一个不合格就刷掉。”
        //行为‌：对数组中每个元素执行回调函数，若所有元素都使回调返回 true，则 every() 返回 true；一旦有任意元素使回调返回 false，立即返回 false 并停止遍历。
        return this.MyFooter.length !== 0 && this.MyFooter.every(item => item.done);
      },
      set(value) {
        console.log("值：" + value);
        this.MyFooter.forEach(item => {
          item.done = value;
        });
      }
    },
    checkedNumber() {
      return this.MyFooter.filter(item => item.done).length;
    }
  },
  methods: {
    footerDeleteAllMsg() {
      // this.deleteAllMsg(); 
      this.$bus.$emit("deleteAllMsg")
    }
  },
  beforedestroy() {
    // 组件销毁前，移除事件监听器（如果有的话）
    this.$bus.$off('deleteAllMsg');
  }

};
</script>

<style scoped>
  .todo-footer {
    height: 40px;
    line-height: 40px;
    padding-left: 6px;
    margin-top: 5px;
  }

  .todo-footer label {
    display: inline-block;
    margin-right: 20px;
    cursor: pointer;
  }

  .todo-footer label input {
    position: relative;
    top: -1px;
    vertical-align: middle;
    margin-right: 5px;
  }

  .todo-footer button {
    float: right;
    margin-top: 5px;
  }
</style>