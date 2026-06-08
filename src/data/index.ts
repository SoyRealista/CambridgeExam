import type { Level, LevelContent, Skill } from './types'
import { a2 } from './a2'
import { b1 } from './b1'
import { b2 } from './b2'
import { c1 } from './c1'
import { c2 } from './c2'

export const levels: LevelContent[] = [a2, b1, b2, c1, c2]

export function getLevel(level: Level): LevelContent | undefined {
  return levels.find((l) => l.level === level)
}

export const skillMeta: Record<Skill, { label: string; icon: string; desc: string }> = {
  reading: {
    label: 'Reading',
    icon: '📖',
    desc: 'Read texts and answer comprehension questions.',
  },
  useOfEnglish: {
    label: 'Use of English',
    icon: '🧩',
    desc: 'Grammar and vocabulary in context.',
  },
  listening: {
    label: 'Listening',
    icon: '🎧',
    desc: 'Listen to audio read aloud and answer questions.',
  },
  writing: {
    label: 'Writing',
    icon: '✍️',
    desc: 'Write to a prompt and self-assess against Cambridge criteria.',
  },
  speaking: {
    label: 'Speaking',
    icon: '🎤',
    desc: 'Answer the examiner by voice and get instant feedback.',
  },
}

export const skillOrder: Skill[] = [
  'reading',
  'useOfEnglish',
  'listening',
  'writing',
  'speaking',
]

export type { Level, LevelContent, Skill }
