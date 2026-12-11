// src/api/https.ts
import axios from "axios";
import { API_URL } from "../config";

export default async function fetchJson<T>(path: string): Promise<T> {
  const response = await axios.get<T>(`${API_URL}${path}`);
  return response.data as T;
}