import axios from "axios";
import { API_URL } from "../config";

export const fetchRoadmaps = async () => {
  const { data } = await axios.get(`${API_URL}/roadmaps`);
  return data;
};

export const fetchRoadmap = async (id: string) => {
  const { data } = await axios.get(`${API_URL}/roadmaps/${id}`);
  return data;
};

export const createRoadmap = async (payload: any) => {
  const { data } = await axios.post(`${API_URL}/roadmaps`, payload);
  return data;
};

export const updateRoadmap = async (id: string, payload: any) => {
  const { data } = await axios.put(`${API_URL}/roadmaps/${id}`, payload);
  return data;
};