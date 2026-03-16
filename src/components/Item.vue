<template>
  <!--  appear 一出场就有动画 -->
  <transition appear name="animate__animated animate__bounce" enter-active-class="animate__jello" leave-active-class="animate__backOutUp">
          <li>
            <label>
              <input type="checkbox" :checked="item.done" @change="aditMsg(item.id)"/>
              <span v-show="!item.editing">{{item.name}}</span>
              <input class="input-edit" 
              @keydown.enter="editdown" @blur="onblur"
              v-show="item.editing" type="text" :value="item.name" />
            </label>
            <button class="btn btn-danger" @click="deleteMsg(item.id)">删除</button>
            <button v-show="!item.editing" class="btn btn-edit" @click = "edit">编辑</button>
          </li>
  </transition>
</template>

<script>
import 'animate.css';
const vc = {
  props: {
    item: {
      type: Object,
      required: true
    },
    // deteleTodo:{
    //   type: Function,
    //   required: true
    // }
  },

  methods: {
    aditMsg(id){
      this.item.done = !this.item.done;
      // console.log(this.item);
    },
    deleteMsg(id){
      this.$bus.$emit('deteleTodo' , id);
    },
    edit(){
      if(this.item.hasOwnProperty('editing')){
        this.item.editing = true;
      }else{
        console.log('没有editing属性');
        this.$set(this.item , 'editing' , true);
      }

      // 指定的回调，在DOM节点更新完成后再调用~  
      this.$nextTick(() => {
        const inputEdit = this.$el.querySelector('.input-edit');
        inputEdit.focus();
      });
      
    },
    editdown(event){
      if(!event.target.value.trim()){
        return alert('输入不能为空');
      }
      this.item.name = event.target.value;
      // this.$set(this.item , 'editing' , false);
      this.item.editing = false;
      // console.log(this.item);

    },
    onblur(){
      console.log('失去焦点');
      // this.$set(this.item , 'editing' , false);
      this.item.editing = false;
    }
  },
  beforedestroy() {
    // 组件销毁前，移除事件监听器（如果有的话）
    this.$bus.$off('deteleTodo');
  }

}
console.log(vc);
export default vc;
</script>

<style scoped>
  li {
    list-style: none;
    height: 36px;
    line-height: 36px;
    padding: 0 5px;
    border-bottom: 1px solid #ddd;
  }

  li label {
    float: left;
    cursor: pointer;
  }

  li label li input {
    vertical-align: middle;
    margin-right: 6px;
    position: relative;
    top: -1px;
  }

  li button {
    float: right;
    display: none;
    margin-top: 3px;
  }

  li:before {
    content: initial;
  }

  li:last-child {
    border-bottom: none;
  }

  li:hover button {
    /* background-color: #ddd; */
    display: block;
  }
</style>