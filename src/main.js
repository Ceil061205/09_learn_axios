import { createApp } from 'vue'
import axios from 'axios'
import App from './App.vue'
import hyRequest from './service'

createApp(App).mount('#app')

hyRequest.request({
  url: '/posts'
}).then(res => {
  console.log(res)
})
hyRequest.get({
  url: '/posts',
  params: {
    id: 1
  }
}).then(res => {
  console.log(res)
})
hyRequest.post({
  url: '/posts',
  data: {
    title: 'hello'
  }
}).then(res => {
  console.log(res)
})
