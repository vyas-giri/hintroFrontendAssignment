export type UserProfile = {
  id: string
  email: string
  firstName: string
  lastName: string
  login_method: string
  status: string
  is_hintro_admin: boolean
  createdAt: string
  updatedAt: string
}

export type Subscription = {
  plan: string
  billing_cycle: string
  status: string
}

export type UsageMetric = {
  used: number
  limit: number
  percentage: number
}

export type DashboardUsage = {
  kb_files: UsageMetric
  vocab_terms: number
  notes: number
}

export type DashboardResponse = {
  user: UserProfile
  subscription: Subscription | null
  usage: DashboardUsage
}

export type CallStats = {
  totalSessions: number
  averageDuration: number
  totalAIInteractions: number
  lastSession: string[]
}

export type CallParticipant = {
  name: string
  isUser: boolean
}

export type CallSession = {
  _id: string
  user_id: string
  status: string
  client: string
  description: string
  started_at: string
  ended_at: string
  total_duration_seconds: number
  language: string[]
  auto_gen_ai_response: boolean
  save_transcript: boolean
  transcript: string | null
  transcript_final: boolean
  ai_interactions: number
  call_framework_id: string | null
  participants: CallParticipant[]
  ended_reason: string
  createdAt: string
  updatedAt: string
}

export type Pagination = {
  page: number
  limit: number
  totalCount: number
  totalPages: number
  hasNextPage: boolean
  hasPrevPage: boolean
}

export type CallHistoryResponse = {
  callSessions: CallSession[]
  pagination: Pagination
}
