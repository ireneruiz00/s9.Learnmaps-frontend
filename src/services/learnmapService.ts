import axios from "axios";
import { API_URL } from "../config";


export const createRoadmap = async (data: any) => {
  const res = await axios.post(API_URL, data);
  return res.data;
}