import axios from "axios";
import { API_URL } from "../config";


export const createLearnmap = async (data: any) => {
  const res = await axios.post(API_URL, data);
  return res.data;
}