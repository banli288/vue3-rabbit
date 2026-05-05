import http from '@/utils/http'

export function getLayoutAPI() {
  return http({
    url: '/home/category/head'
  })
}