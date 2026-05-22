import { useEffect, useMemo, useState } from 'react'
import {
  Bars3Icon,
  CalendarDaysIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  PlusIcon,
  PlayIcon,
  SparklesIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline'
import { fetchCallHistory, fetchCallStats, fetchDashboard, fetchProfile } from '../api/client'
import { getMockData } from '../data/mockData'
import type { CallHistoryResponse, CallStats, DashboardResponse, UserProfile } from '../api/types'
import CallItem from '../components/CallItem'
import LogoutModal from '../components/LogoutModal'
import MobileNav from '../components/MobileNav'
import Sidebar from '../components/Sidebar'
import StatCard from '../components/StatCard'
import UsageCard from '../components/UsageCard'
import { formatDuration, formatRelativeDate } from '../utils/formatters'

const DEFAULT_LIMIT = 10

type DashboardData = {
  profile: UserProfile
  dashboard: DashboardResponse
  stats: CallStats
  history: CallHistoryResponse
}

const Dashboard = () => {
  const [userId, setUserId] = useState<'u1' | 'u2'>('u1')
  const [limit, setLimit] = useState(DEFAULT_LIMIT)
  const [data, setData] = useState<DashboardData>(() => getMockData('u1', DEFAULT_LIMIT))
  const [loading, setLoading] = useState(true)
  const [usingFallback, setUsingFallback] = useState(false)
  const [logoutOpen, setLogoutOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    const load = async () => {
      setLoading(true)
      const fallback = getMockData(userId, limit)

      try {
        const results = await Promise.allSettled([
          fetchProfile(userId, controller.signal),
          fetchDashboard(userId, controller.signal),
          fetchCallStats(userId, controller.signal),
          fetchCallHistory(userId, limit, controller.signal),
        ])

        if (controller.signal.aborted) {
          return
        }

        const [profileRes, dashboardRes, statsRes, historyRes] = results
        const fallbackUsed = results.some((result) => result.status === 'rejected')

        setData({
          profile: profileRes.status === 'fulfilled' ? profileRes.value : fallback.profile,
          dashboard:
            dashboardRes.status === 'fulfilled' ? dashboardRes.value : fallback.dashboard,
          stats: statsRes.status === 'fulfilled' ? statsRes.value : fallback.stats,
          history: historyRes.status === 'fulfilled' ? historyRes.value : fallback.history,
        })
        setUsingFallback(fallbackUsed)
      } catch {
        if (!controller.signal.aborted) {
          setData(fallback)
          setUsingFallback(true)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    load()

    return () => {
      controller.abort()
    }
  }, [userId, limit])

  const lastSessionLabel = useMemo(() => {
    const latestSession = data.stats.lastSession[0]
    return latestSession ? formatRelativeDate(latestSession) : '-'
  }, [data.stats.lastSession])

  const usage = data.dashboard.usage
  const calls = data.history.callSessions

  return (
    <div className="min-h-screen">
      <MobileNav open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      <div className="mx-auto flex min-h-screen w-full lg:w-[80vw]">
        <div className="hidden lg:flex">
          <Sidebar />
        </div>
        <main className="flex-1">
          <header className="border-b border-ink-200 bg-white px-4 py-5 lg:px-10">
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    className="rounded-full border border-ink-200 p-2 text-ink-700 lg:hidden"
                    onClick={() => setMobileNavOpen(true)}
                    aria-label="Open navigation"
                  >
                    <Bars3Icon className="h-5 w-5" />
                  </button>
                  <p className="text-sm font-semibold text-ink-900">Dashboard</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    className="flex items-center gap-2 rounded-full border border-ink-200 px-3 py-1 text-xs font-semibold text-ink-700"
                  >
                    <PlayIcon className="h-4 w-4" />
                    Watch Tutorial
                  </button>
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-ink-200 bg-ink-100 text-xs font-semibold text-ink-700"
                    aria-label="Open profile"
                  >
                    {data.profile.firstName.charAt(0)}
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-sm text-ink-500">Hi, {data.profile.firstName}</p>
                  <h1 className="text-2xl font-semibold text-ink-900">Welcome to Hintro</h1>
                  <p className="text-xs text-ink-500">Ready to make your next call smarter?</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setLogoutOpen(true)}
                    className="rounded-full border border-ink-200 px-4 py-2 text-xs font-semibold text-ink-700"
                  >
                    Log out
                  </button>
                  <button
                    type="button"
                    className="flex items-center gap-2 rounded-full bg-ink-900 px-4 py-2 text-xs font-semibold text-white"
                  >
                    <PlusIcon className="h-4 w-4" />
                    Start New Call
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1 rounded-full border border-ink-200 bg-white p-1">
                  {(['u1', 'u2'] as const).map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setUserId(id)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                        userId === id
                          ? 'bg-ink-900 text-white'
                          : 'text-ink-500 hover:bg-ink-100'
                      }`}
                    >
                      {id.toUpperCase()}
                    </button>
                  ))}
                </div>
                <label className="flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs text-ink-500">
                  <span>Limit</span>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={limit}
                    onChange={(event) => {
                      const nextValue = Number(event.target.value)
                      if (!Number.isNaN(nextValue) && nextValue > 0) {
                        setLimit(nextValue)
                      }
                    }}
                    className="w-14 bg-transparent text-right text-xs font-semibold text-ink-900 outline-none"
                  />
                </label>
                <span className="text-[11px] text-ink-500">
                  Recent calls to fetch.
                </span>
              </div>
            </div>
          </header>

          <section className="space-y-5 px-4 py-6 lg:px-10">
            {usingFallback ? (
              <div className="flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                <ExclamationTriangleIcon className="h-5 w-5" />
                API unavailable, showing fallback data.
              </div>
            ) : null}

            {loading ? (
              <div className="space-y-6">
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div
                      key={`stat-${index}`}
                      className="h-16 animate-pulse rounded-xl bg-surface-300"
                    />
                  ))}
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <div
                      key={`usage-${index}`}
                      className="h-24 animate-pulse rounded-xl bg-surface-300"
                    />
                  ))}
                </div>
                <div className="h-52 animate-pulse rounded-2xl bg-surface-300" />
              </div>
            ) : (
              <>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                  <StatCard
                    label="Total Sessions"
                    value={data.stats.totalSessions}
                    icon={<UserGroupIcon className="h-5 w-5" />}
                    tone="pink"
                  />
                  <StatCard
                    label="Average Duration"
                    value={formatDuration(data.stats.averageDuration)}
                    icon={<ClockIcon className="h-5 w-5" />}
                    tone="emerald"
                  />
                  <StatCard
                    label="AI Used"
                    value={`${data.stats.totalAIInteractions} times`}
                    icon={<SparklesIcon className="h-5 w-5" />}
                    tone="violet"
                  />
                  <StatCard
                    label="Last Session"
                    value={lastSessionLabel}
                    icon={<CalendarDaysIcon className="h-5 w-5" />}
                    tone="amber"
                  />
                </div>

                <div className="grid gap-3 md:grid-cols-3">
                  <UsageCard
                    title="Knowledge base files"
                    value={`${usage.kb_files.used} / ${usage.kb_files.limit}`}
                    subtitle="Storage usage"
                    progress={usage.kb_files.percentage}
                  />
                  <UsageCard
                    title="Vocabulary terms"
                    value={`${usage.vocab_terms}`}
                    subtitle="Active terms"
                  />
                  <UsageCard
                    title="Notes"
                    value={`${usage.notes}`}
                    subtitle="Synced notes"
                  />
                </div>

                <div className="rounded-2xl border border-ink-200 bg-white p-6 shadow-sm">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="text-lg font-semibold text-ink-900">Recent calls</h2>
                      <p className="text-sm text-ink-500">
                        {calls.length ? 'Latest conversations and activity' : 'No recent calls yet'}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="rounded-full border border-ink-200 px-4 py-2 text-xs font-semibold text-ink-700"
                    >
                      View history
                    </button>
                  </div>

                  <div className="mt-6 space-y-4">
                    {calls.length ? (
                      calls.map((session) => (
                        <CallItem key={session._id} session={session} />
                      ))
                    ) : (
                      <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-ink-200 px-6 py-10 text-center">
                        <div className="rounded-full bg-ink-100 p-3 text-ink-500">
                          <SparklesIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-ink-900">No Recent Calls</p>
                          <p className="text-xs text-ink-500">
                            Start a new call to see insights here.
                          </p>
                        </div>
                        <button
                          type="button"
                          className="rounded-full bg-ink-900 px-4 py-2 text-xs font-semibold text-white"
                        >
                          Start a call
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </section>
        </main>
      </div>

      <LogoutModal
        open={logoutOpen}
        onClose={() => setLogoutOpen(false)}
        onConfirm={() => setLogoutOpen(false)}
      />
    </div>
  )
}

export default Dashboard
