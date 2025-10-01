import { apiClient } from "./apiClient"

export interface LearnmapPayload {
  title: string
  category: string
  description?: string
  tags?: string[]
  visibility: "public" | "private"
  status: "active" | "completed"
}

// CRUD básicos
export const createLearnmap = (payload: LearnmapPayload) =>
  apiClient.post("/learnmap", {
    ...payload,
    status: "active"           
  }).then((r) => r.data)
    

export const patchLearnmap = (id: string, payload: any) =>
  apiClient.patch(`/learnmap/${id}`, payload).then((r) => r.data)

export const updateLearnmap = (id: string, payload: any) =>
  apiClient.put(`/learnmap/${id}`, payload).then((r) => r.data)

export const deleteLearnmap = (id: string) =>
  apiClient.delete(`/learnmap/${id}`).then((r) => r.data)

export const getLearnmapById = (id: string) =>
  apiClient.get(`/learnmap/${id}`).then((r) => {
    console.log("Fetched learnmap by id:", r.data)
    return r.data
  })

// Extensiones
export const getMyLearnmaps = () => 
  apiClient.get("/learnmap/my").then((r) => {
    return r.data
  })

  

export const getPublicLearnmaps = () =>
  apiClient.get("/learnmap/public").then((r) => r.data)

export const searchLearnmaps = async (params: {
  category?: string
  tags?: string[]
  q?: string
  visibility?: "public" | "private"
  status?: "active" | "completed"
}) => {
  const query = new URLSearchParams()
  if (params.category) query.append("category", params.category)
  if (params.tags?.length) query.append("tags", params.tags.join(","))
  if (params.q) query.append("q", params.q)
  if (params.status) query.append("status", params.status)

  const r = await apiClient.get(`/learnmap/search?${query.toString()}`)
  return r.data
}

export const fetchCategories = () =>
  apiClient.get("/categories").then((r) => r.data)

export const copyLearnmap = (id: string) =>
  apiClient.post(`/learnmap/${id}/copy`).then((r) => r.data)

export const saveLearnmap = (id: string) =>
  apiClient.post(`/learnmap/${id}/save`).then((r) => r.data)

export const unsaveLearnmap = (id: string) =>
  apiClient.post(`/learnmap/${id}/unsave`).then((r) => r.data)

export const getSavedLearnmaps = () =>
  apiClient.get("/learnmap/saved").then((r) => r.data)