import axios from 'axios'

export const orderAPI = axios.create({
  baseURL: 'http://localhost:8080/api',
})

export const inventoryAPI = axios.create({
  baseURL: 'http://localhost:3001/api',
})