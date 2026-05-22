import type {
  CallHistoryResponse,
  CallSession,
  CallStats,
  DashboardResponse,
  UserProfile,
} from '../api/types'

export type MockBundle = {
  profile: UserProfile
  dashboard: DashboardResponse
  stats: CallStats
  history: CallHistoryResponse
}

const userProfiles: Record<string, UserProfile> = {
  u1: {
    id: 'u1',
    email: 'john@example.com',
    firstName: 'John',
    lastName: 'Doe',
    login_method: 'google',
    status: 'active',
    is_hintro_admin: false,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-06-20T14:30:00Z',
  },
  u2: {
    id: 'u2',
    email: 'dianna@example.com',
    firstName: 'Dianna',
    lastName: 'Reyes',
    login_method: 'google',
    status: 'active',
    is_hintro_admin: false,
    createdAt: '2023-11-05T09:12:00Z',
    updatedAt: '2026-05-18T10:11:00Z',
  },
}

const callSessionsU2: CallSession[] = [
  {
    _id: 'cs1',
    user_id: 'u2',
    status: 'ended',
    client: 'Acme Corp',
    description: 'Product demo',
    started_at: '2026-05-20T14:10:00.000Z',
    ended_at: '2026-05-20T15:05:40.000Z',
    total_duration_seconds: 3336,
    language: ['en'],
    auto_gen_ai_response: false,
    save_transcript: true,
    transcript: null,
    transcript_final: false,
    ai_interactions: 4,
    call_framework_id: null,
    participants: [
      { name: 'Dianna Reyes', isUser: true },
      { name: 'Jordan Lee', isUser: false },
    ],
    ended_reason: 'user_ended',
    createdAt: '2026-05-20T14:10:00.000Z',
    updatedAt: '2026-05-20T15:05:40.000Z',
  },
  {
    _id: 'cs2',
    user_id: 'u2',
    status: 'ended',
    client: 'TechStart',
    description: 'Discovery call',
    started_at: '2026-05-18T09:20:00.000Z',
    ended_at: '2026-05-18T10:02:12.000Z',
    total_duration_seconds: 2532,
    language: ['en'],
    auto_gen_ai_response: true,
    save_transcript: true,
    transcript: null,
    transcript_final: false,
    ai_interactions: 6,
    call_framework_id: null,
    participants: [
      { name: 'Dianna Reyes', isUser: true },
      { name: 'Avery Kim', isUser: false },
    ],
    ended_reason: 'user_ended',
    createdAt: '2026-05-18T09:20:00.000Z',
    updatedAt: '2026-05-18T10:02:12.000Z',
  },
  {
    _id: 'cs3',
    user_id: 'u2',
    status: 'ended',
    client: 'BigCorp',
    description: 'Sales call',
    started_at: '2026-05-15T16:05:00.000Z',
    ended_at: '2026-05-15T16:38:10.000Z',
    total_duration_seconds: 1990,
    language: ['en'],
    auto_gen_ai_response: false,
    save_transcript: true,
    transcript: null,
    transcript_final: false,
    ai_interactions: 3,
    call_framework_id: null,
    participants: [
      { name: 'Dianna Reyes', isUser: true },
      { name: 'Client', isUser: false },
    ],
    ended_reason: 'user_ended',
    createdAt: '2026-05-15T16:05:00.000Z',
    updatedAt: '2026-05-15T16:38:10.000Z',
  },
  {
    _id: 'cs4',
    user_id: 'u2',
    status: 'ended',
    client: 'StartupXYZ',
    description: 'Onboarding session',
    started_at: '2026-05-12T12:40:00.000Z',
    ended_at: '2026-05-12T13:10:30.000Z',
    total_duration_seconds: 1830,
    language: ['en'],
    auto_gen_ai_response: false,
    save_transcript: true,
    transcript: null,
    transcript_final: false,
    ai_interactions: 2,
    call_framework_id: null,
    participants: [
      { name: 'Dianna Reyes', isUser: true },
      { name: 'Priya Shah', isUser: false },
    ],
    ended_reason: 'user_ended',
    createdAt: '2026-05-12T12:40:00.000Z',
    updatedAt: '2026-05-12T13:10:30.000Z',
  },
  {
    _id: 'cs5',
    user_id: 'u2',
    status: 'ended',
    client: 'Enterprise Inc',
    description: 'Quarterly review',
    started_at: '2026-05-10T08:30:00.000Z',
    ended_at: '2026-05-10T09:19:00.000Z',
    total_duration_seconds: 2940,
    language: ['en'],
    auto_gen_ai_response: true,
    save_transcript: true,
    transcript: null,
    transcript_final: true,
    ai_interactions: 5,
    call_framework_id: null,
    participants: [
      { name: 'Dianna Reyes', isUser: true },
      { name: 'Rowan Adams', isUser: false },
    ],
    ended_reason: 'user_ended',
    createdAt: '2026-05-10T08:30:00.000Z',
    updatedAt: '2026-05-10T09:19:00.000Z',
  },
  {
    _id: 'cs6',
    user_id: 'u2',
    status: 'ended',
    client: 'Nimbus Labs',
    description: 'Support follow-up',
    started_at: '2026-05-08T17:45:00.000Z',
    ended_at: '2026-05-08T18:09:20.000Z',
    total_duration_seconds: 1460,
    language: ['en'],
    auto_gen_ai_response: false,
    save_transcript: false,
    transcript: null,
    transcript_final: false,
    ai_interactions: 1,
    call_framework_id: null,
    participants: [
      { name: 'Dianna Reyes', isUser: true },
      { name: 'Client', isUser: false },
    ],
    ended_reason: 'user_ended',
    createdAt: '2026-05-08T17:45:00.000Z',
    updatedAt: '2026-05-08T18:09:20.000Z',
  },
  {
    _id: 'cs7',
    user_id: 'u2',
    status: 'ended',
    client: 'Bluewave',
    description: 'Pricing discussion',
    started_at: '2026-05-05T11:15:00.000Z',
    ended_at: '2026-05-05T11:58:00.000Z',
    total_duration_seconds: 2580,
    language: ['en'],
    auto_gen_ai_response: true,
    save_transcript: true,
    transcript: null,
    transcript_final: false,
    ai_interactions: 4,
    call_framework_id: null,
    participants: [
      { name: 'Dianna Reyes', isUser: true },
      { name: 'Casey Patel', isUser: false },
    ],
    ended_reason: 'user_ended',
    createdAt: '2026-05-05T11:15:00.000Z',
    updatedAt: '2026-05-05T11:58:00.000Z',
  },
  {
    _id: 'cs8',
    user_id: 'u2',
    status: 'ended',
    client: 'Acme Corp',
    description: 'Renewal conversation',
    started_at: '2026-05-02T07:45:00.000Z',
    ended_at: '2026-05-02T08:20:00.000Z',
    total_duration_seconds: 2100,
    language: ['en'],
    auto_gen_ai_response: false,
    save_transcript: true,
    transcript: null,
    transcript_final: true,
    ai_interactions: 2,
    call_framework_id: null,
    participants: [
      { name: 'Dianna Reyes', isUser: true },
      { name: 'Client', isUser: false },
    ],
    ended_reason: 'user_ended',
    createdAt: '2026-05-02T07:45:00.000Z',
    updatedAt: '2026-05-02T08:20:00.000Z',
  },
]

const getHistory = (sessions: CallSession[], limit: number): CallHistoryResponse => {
  const safeLimit = Math.max(1, limit)
  const pagedSessions = sessions.slice(0, safeLimit)
  const totalCount = sessions.length
  const totalPages = Math.max(1, Math.ceil(totalCount / safeLimit))

  return {
    callSessions: pagedSessions,
    pagination: {
      page: 1,
      limit: safeLimit,
      totalCount,
      totalPages,
      hasNextPage: totalCount > safeLimit,
      hasPrevPage: false,
    },
  }
}

const dashboardData: Record<string, DashboardResponse> = {
  u1: {
    user: userProfiles.u1,
    subscription: null,
    usage: {
      kb_files: { used: 0, limit: 100, percentage: 0 },
      vocab_terms: 0,
      notes: 0,
    },
  },
  u2: {
    user: userProfiles.u2,
    subscription: {
      plan: 'professional',
      billing_cycle: 'monthly',
      status: 'active',
    },
    usage: {
      kb_files: { used: 181, limit: 1000, percentage: 34 },
      vocab_terms: 104,
      notes: 24,
    },
  },
}

const statsData: Record<string, CallStats> = {
  u1: {
    totalSessions: 0,
    averageDuration: 0,
    totalAIInteractions: 0,
    lastSession: [],
  },
  u2: {
    totalSessions: 126,
    averageDuration: 2211,
    totalAIInteractions: 16,
    lastSession: [
      '2026-05-20T14:10:00.000Z',
      '2026-05-18T09:20:00.000Z',
      '2026-05-15T16:05:00.000Z',
    ],
  },
}

export const getMockData = (userId: string, limit: number): MockBundle => {
  const resolvedUser = userId === 'u2' ? 'u2' : 'u1'
  const profile = userProfiles[resolvedUser]
  const dashboard = dashboardData[resolvedUser]
  const stats = statsData[resolvedUser]
  const history =
    resolvedUser === 'u2' ? getHistory(callSessionsU2, limit) : getHistory([], limit)

  return {
    profile,
    dashboard,
    stats,
    history,
  }
}
