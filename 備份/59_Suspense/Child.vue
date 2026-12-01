<template>
	<div class="child">
		<h2>我是 Child 組件</h2>
        <h3>當前求和為:{{sum}}</h3>
	</div>
</template>

<script setup lang="ts">
    import { ref } from 'vue';
    import axios from 'axios';

    let sum = ref(0)
    let {data:{content}} = await axios.get('網址')
    console.log(content)

</script>

<style>
	.child{
		background-color: #ddd;
		border-radius: 10px;
		padding: 10px;
		box-shadow: 0 0 10px;
    }
</style>