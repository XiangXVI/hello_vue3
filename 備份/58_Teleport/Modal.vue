<template>
    <button @click="isShow = true">展示彈窗</button>
    <teleport to="body"></teleport>
        <div class="modal" v-show="isShow">
            <h2>我是彈窗的標題</h2>
            <p>我是彈窗的內容</p>
            <button @click="isShow = false">關閉彈窗</button>
        </div>
    </teleport>
</template>

<script setup lang="ts" name="Modal">
    import {ref} from 'vue'
    let isShow = ref(false)
</script>

<style scoped>
    .modal{
        width: 200px;
        height: 150px;
        background-color: skyblue;
        border-radius: 10px;
        padding: 5px;
        box-shadow: 0 0 5px;
        text-align: center;
        position: fixed;
        left: 50%;
        top: 20px;
        margin-left: -100px;
    }
</style>