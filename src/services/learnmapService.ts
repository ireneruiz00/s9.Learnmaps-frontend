import { apiClient } from "./apiClient"
import { auth } from "../firebase"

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
  apiClient.post("/roadmaps", payload).then((r) => r.data)

export const patchLearnmap = (id: string, payload: any) =>
  apiClient.patch(`/roadmaps/${id}`, payload).then((r) => r.data)

export const updateLearnmap = (id: string, payload: any) =>
  apiClient.put(`/roadmaps/${id}`, payload).then((r) => r.data)

export const deleteLearnmap = (id: string) =>
  apiClient.delete(`/roadmaps/${id}`).then((r) => r.data)

export const getLearnmapById = (id: string) =>
  apiClient.get(`/roadmaps/${id}`).then((r) => r.data)

// Extensiones
export const getMyLearnmaps = () =>
  apiClient.get("/roadmaps/my").then((r) => r.data)

export const getPublicLearnmaps = () =>
  apiClient.get("/roadmaps/public").then((r) => r.data)

export const searchLearnmaps = (params: {
  category?: string
  tags?: string[]
  q?: string
}) => {
  const query = new URLSearchParams()
  if (params.category) query.append("category", params.category)
  if (params.tags?.length) query.append("tags", params.tags.join(","))
  if (params.q) query.append("q", params.q)

  return apiClient.get(`/roadmaps/search?${query.toString()}`).then((r) => r.data)
}

export const fetchCategories = () =>
  apiClient.get("/categories").then((r) => r.data)

export const copyLearnmap = (id: string) =>
  apiClient.post(`/roadmaps/${id}/copy`).then((r) => r.data)

export const saveLearnmap = (id: string) =>
  apiClient.post(`/roadmaps/${id}/save`).then((r) => r.data)

export const unsaveLearnmap = (id: string) =>
  apiClient.post(`/roadmaps/${id}/unsave`).then((r) => r.data)

export const getSavedLearnmaps = () =>
  apiClient.get("/roadmaps/saved").then((r) => r.data)