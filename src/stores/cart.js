import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const cartDefineStore = defineStore('cart', () => {
  const cartList = ref([])
  const isAll = ref(false)

  const cartadd = (goods) => {
    const item = cartList.value.find((item) => goods.skuId === item.skuId)
    if (item) {
      item.count++
    } else {
      cartList.value.push(goods)
    }
  }

  const delCart = (skuId) => {
    // const idx = cartList.value.findIndex((item) => {
    //   skuId === item.skuId
    // })
    // cartList.value.splice(indexedDB, 1)

    cartList.value = cartList.value.filter(item => item.skuId !== skuId)
  }

  const allCart = computed(() => cartList.value.reduce((a, b) => a + b.count, 0))
  const cartPrice = computed(() => cartList.value.reduce((a, b) => a + b.count * b.price, 0))

  const singelChecked = (skuId, selected) => {
    const idx = cartList.value.find((item) => item.skuId === skuId)
    idx.selected = selected
  }

  const checkList = computed(() => cartList.value.every((item) => item.selected))

  const CheckAll = (selected) => {
    console.log(cartList);
    isAll.value = !isAll.value
    cartList.value.forEach(item => item.selected = isAll.value)
  }
  return { cartList, cartadd, delCart, allCart, cartPrice, singelChecked, checkList, CheckAll, isAll }
}, {
  persist: true
})