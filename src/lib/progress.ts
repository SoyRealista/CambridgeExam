// Local progress tracking using localStorage. No account, no server.
import type { Level, Skill } from '../data/types'

const KEY = 'cambridge-trainer-progress-v1'

export interface CompletionRecord {
  level: Level
  skill: Skill
  bestScore: number // 0-100, or -1 for tasks without a score (writing)
  attempts: number
  lastDate: string // YYYY-MM-DD
}

export interface ProgressData {
  completions: Record<string, CompletionRecord> // keyed by exercise id
  streak: number
  lastPracticeDate: string // YYYY-MM-DD
  totalSessions: number
}

const empty: ProgressData = {
  completions: {},
  streak: 0,
  lastPracticeDate: '',
  totalSessions: 0,
}

export function todayKey(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate(),
  ).padStart(2, '0')}`
}

function daysBetween(a: string, b: string): number {
  if (!a || !b) return Infinity
  const da = new Date(a + 'T00:00:00')
  const db = new Date(b + 'T00:00:00')
  return Math.round((db.getTime() - da.getTime()) / 86_400_000)
}

export function load(): ProgressData {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { ...empty }
    return { ...empty, ...JSON.parse(raw) }
  } catch {
    return { ...empty }
  }
}

function save(data: ProgressData) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data))
  } catch {
    /* storage might be unavailable; fail silently */
  }
}

/** Record that an exercise was completed. score: 0-100, or -1 for unscored. */
export function recordCompletion(
  level: Level,
  skill: Skill,
  exerciseId: string,
  score: number,
): ProgressData {
  const data = load()
  const today = todayKey()

  // streak handling
  const gap = daysBetween(data.lastPracticeDate, today)
  if (data.lastPracticeDate === '') data.streak = 1
  else if (gap === 0) {
    /* already practised today; keep streak */
    if (data.streak === 0) data.streak = 1
  } else if (gap === 1) data.streak += 1
  else if (gap > 1) data.streak = 1
  data.lastPracticeDate = today
  data.totalSessions += 1

  const prev = data.completions[exerciseId]
  data.completions[exerciseId] = {
    level,
    skill,
    bestScore: Math.max(prev?.bestScore ?? -1, score),
    attempts: (prev?.attempts ?? 0) + 1,
    lastDate: today,
  }

  save(data)
  return data
}

export function currentStreak(data?: ProgressData): number {
  const d = data ?? load()
  if (!d.lastPracticeDate) return 0
  const gap = daysBetween(d.lastPracticeDate, todayKey())
  // streak is only "live" if practised today or yesterday
  return gap <= 1 ? d.streak : 0
}

export function isCompleted(id: string, data?: ProgressData): boolean {
  return !!(data ?? load()).completions[id]
}

export function bestScore(id: string, data?: ProgressData): number | null {
  const rec = (data ?? load()).completions[id]
  if (!rec) return null
  return rec.bestScore
}

export interface Stats {
  totalCompleted: number
  totalSessions: number
  streak: number
  byLevel: Record<string, number>
}

export function getStats(): Stats {
  const data = load()
  const byLevel: Record<string, number> = {}
  for (const rec of Object.values(data.completions)) {
    byLevel[rec.level] = (byLevel[rec.level] ?? 0) + 1
  }
  return {
    totalCompleted: Object.keys(data.completions).length,
    totalSessions: data.totalSessions,
    streak: currentStreak(data),
    byLevel,
  }
}

/** Deterministic "exercise of the day" index, rotating daily across a set. */
export function dailyIndex(length: number, d = new Date()): number {
  if (length <= 0) return 0
  const dayNumber = Math.floor(
    new Date(todayKey(d) + 'T00:00:00').getTime() / 86_400_000,
  )
  return dayNumber % length
}
