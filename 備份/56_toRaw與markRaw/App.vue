<template>
	<div class="app">
		<h2>名字:{{person.name}}</h2>
		<h2>年齡:{{person.age}}</h2>
		<button @click="person.age += 1">修改年齡</button>
		<hr>
		<h2>:{{car2}}</h2>
		<button @click="car2.price += 10">點我價格+10</button>
	</div>
</template>

<script setup lang="ts" name="App">
	import { reactive,toRaw,markRaw } from 'vue';

	// 數據
	/* raw */
	let person = reactive({
		name:'tony',
		age:18
	})
	// 用於獲取一個響應式對象的原始對象
	let rawperson = toRaw(person)
	
	/*
	console.log('響應式數據:',person)
	console.log('原始數據:',rawperson)
	*/

	/* markRaw */
	let car = markRaw({brand:'賓士',price:100})
	let car2 = reactive(car)

	console.log(car)
	console.log(car2)
</script>

<style>
	.app{
		background-color: #ddd;
		border-radius: 10px;
		box-shadow: 0 0 10px;
		padding: 10px;
	}
	.button{
		margin-right: 0 5px;
	}
</style>