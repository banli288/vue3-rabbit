import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getLayoutAPI } from '@/apis/layoutAPI'

export const useCategoryStore = defineStore('category', () => {

  const categoryList = ref([]);
  const getCategory = async () => {
    const res = await getLayoutAPI();
    categoryList.value = res.result;
  }
  return {
    categoryList, getCategory
  }
})
