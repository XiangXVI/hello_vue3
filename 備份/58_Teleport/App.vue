<template>
	<div class="outer">
		<h2>我是 App 組件</h2>
		<img src="https://yt3.ggpht.com/keiOY_HfkR-wru0rcvwYLGyGGrYn9sdvZQZsTH9F4RnMHZW5WrPp10BGfcayfPpkTBz6OvhB=s88-c-k-c0x00ffffff-no-rj">
		<br>
		<Modal/>
	</div>
</template>

<script setup lang="ts" name="App">
	import Modal from './Modal.vue';
</script>

<style>
	.outer{
		background-color: #ddd;
		border-radius: 10px;
		padding: 5px;
		box-shadow: 0 0 10px;
		width: 400px;
		height: 400px;
		filter: saturate(200%);
	}
	img{
		width: 270px;
	}
</style>