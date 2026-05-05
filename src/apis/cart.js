import http from "@/utils/http";

export const enterCartAPI = ({ skuId, count }) => {
  return http({
    url: "/member/cart",
    method: "POST",
    data: {
      skuId,
      count,
    },
  });
};
//获取最新购物车
export const getCartAPI = () => {
  return http({
    url: "/member/cart",
  });
};
//删除购物车
export const deleteCartAPI = (ids) => {
  return http({
    url: "/member/cart",
    method: "DELETE",
    data: {
      ids,
    },
  });
};
//
export const mergeAPI = (data) => {
  return http({
    url: "/member/cart/merge",
    method: "POST",
    data,
  });
};
