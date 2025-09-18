import axios from "axios"
import { API_URL } from "../config"
import { auth } from "../firebase"

export const apiClient = axios.create({
  baseURL: API_URL,
})

apiClient.interceptors.request.use(async (config) => {
  const user = auth.currentUser
  if (user) {
    const token = await user.getIdToken()
    config.headers.Authorization = `Bearer ${token}`
    console.log("Token enviado:", token)
  }
  return config
})