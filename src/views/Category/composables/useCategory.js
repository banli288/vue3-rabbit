import { getTopCategoryAPI } from "@/apis/category";
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { onBeforeRouteUpdate } from "vue-router";

export function useCategory() {
  const categoryData = ref({});
  const route = useRoute();
  const getCategory = async () => {
    const res = await getTopCategoryAPI(route.params.id);
    categoryData.value = res.result;
  };
  onMounted(() => getCategory());
  onBeforeRouteUpdate((to) => {
    // console.log(222);
    getCategory(to.params.id);
  });
  return {
    categoryData,
  };
}
