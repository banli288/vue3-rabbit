import axios from "axios";
import { ElMessage } from "element-plus";
import "element-plus/theme-chalk/el-message.css";
import { userDefineStore } from "@/stores/user";
import router from "@/router";
// import { useRouter } from "vue-router";
// const router = useRouter();


const http = axios.create({
  baseURL: 'http://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout: 5000
})
// axios请求拦截器
http.interceptors.request.use(config => {

  const userDefine = userDefineStore();
  const token = userDefine.formRef.token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}, e => Promise.reject(e))
// axios响应式拦截器
http.interceptors.response.use(res =>
  res.data, e => {
    // 统一错误提示
    ElMessage({
      type: 'warning',
      message: e.response.data.message
    })

    if (e.response.status === 401) {
      const userDefine = userDefineStore();
      userDefine.clearFormRef()
      router.push('/login')
    }


    return Promise.reject(e)
  })

export default http