// 请求和响应拦截
// 对实例配置拦截器
axios.interceptors.request.use((config) => {
  console.log('请求成功拦截');
  // 1.显示loading的动画


  // 2.对原来的config做一些修改:header,token,cookie,params等

    // 请求拦截逻辑
    return config
}, (error) => {
    console.log('请求失败拦截');
    // 处理错误
    return error
  }
)
axios.interceptors.response.use(res => {
  console.log('响应成功拦截');
  // 结束loading的动画
  
  // 2.对原来的res做一些修改:data,header等

    // 响应拦截逻辑, 直接返回data部分,用的时候直接用res即可
    return res.data
}, (error) => {
    console.log('响应失败拦截');
    // 处理错误
    return error
  }
)

axios.get('https://jsonplaceholder.typicode.com/posts').then(res => {
  // 用的时候直接用res即可
    console.log(res);
  }
)