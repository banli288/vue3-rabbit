import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { userDefineStore } from "@/stores/user";
import { enterCartAPI, getCartAPI, deleteCartAPI, mergeAPI } from "@/apis/cart";

export const cartDefineStore = defineStore(
  "cart",
  () => {
    const cartList = ref([]);
    const cartStore = userDefineStore();
    const updateCartList = async () => {
      const res = await getCartAPI();
      cartList.value = res.result;
      //
      mergeAPI(
        cartStore.cartList.map((item) => {
          return {
            skuId: item.skuId,
            selected: item.selected,
            count: item.count,
          };
        }),
      );
      cartStore.updateCartList();
    };
    const islogin = computed(() => cartStore.formRef.token);
    //添加购物车
    const cartadd = async (goods) => {
      const { skuId, count } = goods;
      if (islogin.value) {
        await enterCartAPI({ skuId, count });
        updateCartList();
      } else {
        const item = cartList.value.find((item) => goods.skuId === item.skuId);
        if (item) {
          item.count++;
        } else {
          cartList.value.push(goods);
        }
      }
    };

    //删除购物车
    const delCart = async (skuId) => {
      if (islogin.value) {
        await deleteCartAPI([skuId]);
        updateCartList();
      } else {
        const idx = cartList.value.findIndex((item) => {
          skuId === item.skuId;
        });
        cartList.value.splice(idx, 1);
      }
      // cartList.value = cartList.value.filter((item) => item.skuId !== skuId);
    };

    //退出购物车
    const clearCart = () => {
      cartList.value = [];
    };

    //

    const allCart = computed(() =>
      cartList.value.reduce((a, b) => a + b.count, 0),
    );
    const cartPrice = computed(() =>
      cartList.value.reduce((a, b) => a + b.count * b.price, 0),
    );

    const singelChecked = (skuId, selected) => {
      const idx = cartList.value.find((item) => item.skuId === skuId);
      idx.selected = selected;
    };
    //全选
    const isAll = computed(() => cartList.value.every((item) => item.selected));

    // const CheckAll = (selected) => {
    //   console.log(cartList);
    //   isAll.value = !isAll.value;
    //   cartList.value.forEach((item) => (item.selected = isAll.value));
    // };
    const CheckAll = (selected) => {
      console.log(selected);

      console.log(cartList);
      // isAll.value = !isAll.value;
      const temp = !isAll.value;
      cartList.value.forEach((item) => (item.selected = temp));
    };

    const selectedAccount = computed(() =>
      cartList.value
        .filter((item) => item.selected)
        .reduce((a, b) => a + b.count, 0),
    );

    const selectedPrice = computed(() =>
      cartList.value
        .filter((item) => item.selected)
        .reduce((a, b) => a + b.count * b.price, 0),
    );

    return {
      cartList,
      cartadd,
      delCart,
      clearCart,
      allCart,
      cartPrice,
      singelChecked,
      isAll,
      CheckAll,
      selectedAccount,
      selectedPrice,
    };
  },
  {
    persist: true,
  },
);
