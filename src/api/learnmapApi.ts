import axios from "axios";
import { API_URL } from "../config";

export const fetchLearnmaps = async () => {
  const { data } = await axios.get(`${API_URL}/roadmaps`);
  return data;
}

export const fetchLearnmap = async (id: string) => {
  const { data } = await axios.get(`${API_URL}/roadmaps/${id}`);
  return data;
}

export const createLearnmap = async (payload: any) => {
  const { data } = await axios.post(`${API_URL}/roadmaps`, payload);
  return data;
}

export const updateLearnmap = async (id: string, payload: any) => {
  const { data } = await axios.put(`${API_URL}/roadmaps/${id}`, payload);
  return data;
};