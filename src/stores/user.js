import { defineStore } from "pinia";
import { ref } from "vue";
import { getFormAPI } from "@/apis/form";
import router from "@/router";
import { cartDefineStore } from "./cartStore";

// export const userDefineStore = defineStore('user', {
//   state: () => ({ formRef: {} }),
//   getters: {
//     getFormRef: (state) => {
//       return async function ({ account, password }) {
//         const res = await getFormAPI({ account, password });
//         console.log(res.code === '1');

//         if (res.code === '1') {
//           ElMessage({ type: "success", message: "登录成功" });
//           state.formRef.value = res.result
//           console.log('aaaaaaaaa');

//           router.replace({ path: "/" });
//         }
//         console.log(res);

//         try {
//         } catch {
//           console.log("错误");

//         }
//       }
//     }
//   },
//   actions: {
//     increment() {
//       this.count++
//     },
//   },
// })

export const userDefineStore = defineStore(
  "user",
  () => {
    const usecartStore = cartDefineStore();
    const formRef = ref({});
    async function getFormRef({ account, password }) {
      const res = await getFormAPI({ account, password });
      console.log(res.code === "1");

      if (res.code === "1") {
        ElMessage({ type: "success", message: "登录成功" });
        formRef.value = res.result;
        console.log("aaaaaaaaa");

        router.replace({ path: "/" });
      }
      console.log(res);

      try {
      } catch {
        console.log("错误");
      }
    }
    //退出登录
    const clearFormRef = () => {
      formRef.value = {};
      usecartStore.clearCart();
    };
    return {
      formRef,
      getFormRef,
      clearFormRef,
    };
  },
  {
    persist: true,
  },
);
