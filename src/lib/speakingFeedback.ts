// Local, rule-based assessment of a spoken answer. Runs entirely in the
// browser from the transcript produced by the Web Speech API — zero token cost.

import type { Level } from '../data/types'

export interface SpeakingScore {
  band: number // 0-5, Cambridge-style
  label: string
  words: number
  durationSec: number
  wordsPerMinute: number
  uniqueRatio: number
  positives: string[]
  tips: string[]
}

const FILLERS = ['um', 'uh', 'er', 'erm', 'like', 'you know', 'basically']
// Higher-level connectives reward more sophisticated discourse.
const CONNECTIVES = [
  'because', 'however', 'although', 'therefore', 'whereas', 'moreover',
  'furthermore', 'in addition', 'for example', 'for instance', 'on the other hand',
  'as a result', 'in my opinion', 'i think', 'i believe', 'firstly', 'secondly',
  'finally', 'in conclusion', 'despite', 'nevertheless', 'consequently',
]

// Minimum words we'd hope for, by level, for a reasonably developed answer.
const TARGET_WORDS: Record<Level, number> = { A2: 20, B1: 35, B2: 55, C1: 75, C2: 90 }

function countOccurrences(haystack: string, needles: string[]): number {
  let n = 0
  for (const needle of needles) {
    const re = new RegExp(`\\b${needle.replace(/ /g, '\\s+')}\\b`, 'gi')
    const m = haystack.match(re)
    if (m) n += m.length
  }
  return n
}

export function assessSpeaking(
  transcript: string,
  durationSec: number,
  level: Level,
): SpeakingScore {
  const clean = transcript.trim()
  const tokens = clean.length ? clean.split(/\s+/) : []
  const words = tokens.length
  const lower = clean.toLowerCase()

  const uniqueWords = new Set(tokens.map((t) => t.toLowerCase().replace(/[^a-z']/g, '')))
  uniqueWords.delete('')
  const uniqueRatio = words ? uniqueWords.size / words : 0

  const safeDuration = Math.max(durationSec, 1)
  const wpm = Math.round((words / safeDuration) * 60)

  const fillerCount = countOccurrences(lower, FILLERS)
  const connectiveCount = countOccurrences(lower, CONNECTIVES)
  const target = TARGET_WORDS[level]

  const positives: string[] = []
  const tips: string[] = []

  // --- scoring ---------------------------------------------------------
  let score = 0

  // 1. Length / development (0-2)
  if (words >= target) {
    score += 2
    positives.push(`Good length — you produced ${words} words, a well-developed answer.`)
  } else if (words >= target * 0.6) {
    score += 1
    tips.push(`Try to extend your answer. Aim for at least ${target} words at this level.`)
  } else {
    tips.push(`Your answer was short (${words} words). Add reasons, examples or details.`)
  }

  // 2. Vocabulary range (0-1)
  if (uniqueRatio >= 0.65 && words >= 15) {
    score += 1
    positives.push('Varied vocabulary — you avoided repeating the same words.')
  } else if (words >= 15) {
    tips.push('Try to vary your vocabulary; you repeated several words.')
  }

  // 3. Discourse / linking (0-1)
  if (connectiveCount >= 2) {
    score += 1
    positives.push('Nice use of linking words to connect your ideas.')
  } else {
    tips.push('Use linking words (because, however, for example) to structure your ideas.')
  }

  // 4. Fluency / fillers (0-1)
  const fillerRatio = words ? fillerCount / words : 1
  if (words >= 10 && fillerRatio < 0.06) {
    score += 1
    positives.push('Fluent delivery with very few hesitations.')
  } else if (fillerCount > 0) {
    tips.push(`Reduce fillers ("um", "like") — detected about ${fillerCount}. Pause silently instead.`)
  }

  // Pace feedback (doesn't change the band, just guidance).
  if (words >= 15) {
    if (wpm < 80) tips.push('You spoke quite slowly. A natural pace is around 110–150 wpm.')
    else if (wpm > 180) tips.push('You spoke very fast. Slow down a little for clarity.')
    else positives.push(`Comfortable speaking pace (${wpm} words/min).`)
  }

  const band = Math.max(0, Math.min(5, score))
  const labels = [
    'Keep practising',
    'Getting started',
    'Developing',
    'Competent',
    'Strong',
    'Excellent',
  ]

  if (!positives.length) positives.push('You completed the task — every attempt builds fluency.')

  return {
    band,
    label: labels[band],
    words,
    durationSec: Math.round(durationSec),
    wordsPerMinute: wpm,
    uniqueRatio,
    positives,
    tips,
  }
}
