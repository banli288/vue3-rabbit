import http from "@/utils/http";


export function getFormAPI({ account, password }) {
  return http({
    url: "/login",
    method: "POST",
    data: {
      account,
      password
    }
  });
}