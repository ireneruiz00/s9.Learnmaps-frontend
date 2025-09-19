import axios from "axios"
import { API_URL } from "../config"
import { auth } from "../firebase"

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Cache-Control': 'no-cache',
    'Pragma': 'no-cache'
  }
})

