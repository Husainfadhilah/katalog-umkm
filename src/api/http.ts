import axios, { type AxiosRequestConfig } from "axios";
import { API_URL } from "../config";

const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export default async function request<T>(
  config: AxiosRequestConfig,
): Promise<T> {
  const response = await apiClient.request<T>(config);
  return response.data;
}

export async function fetchJson<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_URL.replace(/\/$/, "")}${path}`, init);

  // fetch tidak otomatis throw saat 404 atau 500, jadi dicek manual
  if (!response.ok) {
    throw new Error(`Request gagal dengan status ${response.status}`);
  }

  return (await response.json()) as T;
}