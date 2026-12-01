import { customRef } from "vue";
export default function(initValue:string,delay:number){
    // 使用 Vue 提供的默認 ref 定義響應式數據,數據一變,頁面就更新
	// let msg = ref("你好")

	// 使用 Vue 提供的 customRef 定義響應式數據
	let timer:number
	// track(追蹤)、trigger(觸發)
	let msg = customRef((track,trigger)=>{
		return {
			// get 何時調用? msg 被讀取時
			get(){
				track() // 告訴 Vue 數據msg很重要,你要對 msg 進行持續更新,一旦 msg 變化就去更新
				return initValue
			},
			// set 何時調用? msg 被修改時
			set(value){
				clearTimeout(timer)
				timer = setTimeout(()=>{
					initValue = value
					trigger() // 通知 Vue 一下數據 msg 變化了
					},delay);
			}
		}
	})
}