// 1.baseURL
const baseURL = 'https://jsonplaceholder.typicode.com'

// 给axios实例配债公共方基础配置
axios.defaults.baseURL = baseURL
axios.defaults.timeout = 10000
axios.defaults.headers = {}

axios.get("/posts").then(res => {
  console.log(res);
})

// 2.发送多个请求,等到所有请求都完成之后再执行回调函数
// Promise.all()
axios.all([
  axios.get("/posts"),
  axios.get("/gets")
]).then(res => {
  console.log(res);
})
