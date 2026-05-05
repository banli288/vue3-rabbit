import http from "@/utils/http";

/**
 * @description: 获取分类数据
 * @param {*} id 分类id
 * @return {*}
 */ export function getDetailAPI(id) {
  return http({
    url: "/goods",
    params: {
      id,
    },
  });
}

/**
 * 获取热榜商品
 * @param {Number} id - 商品id
 * @param {Number} type - 1代表24小时热销榜 2代表周热销榜
 * @param {Number} limit - 获取个数
 */ export const fetchHotGoodsAPI = ({ id, type, limit = 3 }) => {
  return http({
    url: "/goods/hot",
    params: {
      id,
      type,
      limit,
    },
  });
};
