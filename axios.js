import { useUserStore } from '@/stores/userStore'
import axios from 'axios'

export const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
})

axiosClient.interceptors.request.use((config) => {
  const userStore = useUserStore()
  config.headers.Authorization = `Bearer ${userStore.token}`

  return config
})
