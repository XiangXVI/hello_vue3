<template>
	<div class="app">
		<h2>當前sum1為:{{sum1}}</h2>
		<h2>當前sum2為:{{sum2}}</h2>
		<h2>當前car1為:{{car1}}</h2>
		<button @click="changeSum1">點我sum1+1</button>
		<button @click="changeSum2">點我sum2+1</button>
		<button @click="changeBrand2">點我修改品牌(car2)</button>
		<button @click="changeColor2">點我修改顏色(car2)</button>
		<button @click="changePrice2">點我修改價格(car2)</button>
	</div>
</template>

<script setup lang="ts" name="App">
	import { ref,reactive,readonly,shallowReadonly} from 'vue';

	// 數據
	let sum1 = ref(0)
	let sum2 = readonly(sum1)
	let car1 = reactive({
		brand:'賓士',
		option:{
			color:'紅色',
			price:100
		}
	})
	let car2 = shallowReadonly(car1)

	// 方法
	function changeSum1(){
		sum1.value += 1
	}
	function changeSum2(){
		sum2.value += 1 // sum2 是不能修改的
	}
	function changeBrand2(){
		car2.brand = '寶馬' // 第一層是不能修改的
	}
	function changeColor2(){
		car2.option.color = '綠色'
	}
	function changePrice2(){
		car2.option.price += 10
	}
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