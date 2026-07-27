import Axios from 'axios'
import type { AxiosError, AxiosRequestConfig } from 'axios'

/** 后端真实地址（SSR 直连） */
const API_ORIGIN =
  import.meta.env.VITE_API_ORIGIN ?? 'http://localhost:4000'

/**
 * - 浏览器：同源 `/api`，由 Vite proxy 转发并去掉前缀
 * - SSR：直连后端 origin（Node 无 CORS）
 * - 可用 VITE_API_BASE_URL 覆盖浏览器 baseURL
 */
const API_BASE_URL = import.meta.env.SSR
  ? API_ORIGIN
  : (import.meta.env.VITE_API_BASE_URL ?? '/api')

export const axiosInstance = Axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

axiosInstance.interceptors.request.use(
  (config) => config,
  (error: AxiosError) => Promise.reject(error),
)

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => Promise.reject(error),
)

export const apiClient = <T>(
  config: AxiosRequestConfig,
  options?: AxiosRequestConfig,
): Promise<T> => {
  return axiosInstance({ ...config, ...options }).then(({ data }) => data)
}

export type ErrorType<T = unknown> = AxiosError<T>
export type BodyType<T> = T
