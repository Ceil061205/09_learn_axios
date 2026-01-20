// // 1.发送request请求
// axios.request({
//   url: 'https://jsonplaceholder.typicode.com/posts',
//   method: 'get'
// }).then(res => {
//   console.log(res)
//   }
// )

// // 2.发送get请求
// axios.get('https://jsonplaceholder.typicode.com/posts').then(res => {
//   console.log(res);
// })
// axios.get('/api/user', {
//   // params 是拼接到url后面的
//   params: {
//     id: 12345,
//     name: 'zhangsan'
//   }
// }).then(res => {
//   console.log(res);
// })

// // 3.发送post请求
// axios.post('https://jsonplaceholder.typicode.com/posts', {
//   id: 12345,
//   name: 'zhangsan'
// }).then(res => {
//   console.log(res);
// })
axios.post("https://jsonplaceholder.typicode.com/posts", {
  data: {
    id: 12345,
    name: "zhangsan",
  },
}).then((res) => {
  console.log(res);
});