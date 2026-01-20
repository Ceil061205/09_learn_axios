// axios默认库提供给我们的实例对象
// axios.get("https://jsonplaceholder.typicode.com/posts")

// 创建其他的axios实例
const instance1 = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: {}
})
instance1.get('/posts').then(res => {
    console.log(res);
  }
)

const instance2 = axios.create({
  baseURL: 'https://jsonplaceholderxxxxx',
  timeout: 20000,
  headers: {}
})