import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/api/roadmaps` // ajusta a tu backend

export const createRoadmap = async (data: any) => {
  const res = await axios.post(API_URL, data);
  return res.data;
}