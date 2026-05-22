import type {
  CallHistoryResponse,
  CallStats,
  DashboardResponse,
  UserProfile,
} from './types'

const DEFAULT_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? 'https://mock-backend-hintro.vercel.app'

const buildUrl = (path: string, params?: Record<string, string | number>) => {
  const url = new URL(path, DEFAULT_BASE_URL)
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, String(value))
    })
  }
  return url.toString()
}

const request = async <T>(
  path: string,
  userId: string,
  params?: Record<string, string | number>,
  signal?: AbortSignal,
): Promise<T> => {
  const response = await fetch(buildUrl(path, params), {
    headers: {
      'x-user-id': userId,
    },
    signal,
  })

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`)
  }

  return (await response.json()) as T
}

export const fetchProfile = (userId: string, signal?: AbortSignal) =>
  request<UserProfile>('/api/auth/profile', userId, undefined, signal)

export const fetchDashboard = (userId: string, signal?: AbortSignal) =>
  request<DashboardResponse>('/api/auth/dashboard', userId, undefined, signal)

export const fetchCallStats = (userId: string, signal?: AbortSignal) =>
  request<CallStats>('/api/call-sessions/stats', userId, undefined, signal)

export const fetchCallHistory = (
  userId: string,
  limit: number,
  signal?: AbortSignal,
) => request<CallHistoryResponse>('/api/call-sessions', userId, { limit }, signal)
