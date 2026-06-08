export type Level = 'A2' | 'B1' | 'B2' | 'C1' | 'C2'

export type Skill =
  | 'reading'
  | 'useOfEnglish'
  | 'listening'
  | 'writing'
  | 'speaking'

export interface MCQQuestion {
  id: string
  text: string
  options: string[]
  /** index of the correct option */
  answer: number
  explanation?: string
}

export interface ReadingTask {
  id: string
  title: string
  /** short context shown above the passage */
  intro: string
  passage: string
  questions: MCQQuestion[]
}

export interface GapItem {
  /** sentence containing a single "____" marking the gap */
  text: string
  options: string[]
  answer: number
  explanation?: string
}

export interface UseOfEnglishTask {
  id: string
  title: string
  instructions: string
  items: GapItem[]
}

export interface ListeningTask {
  id: string
  title: string
  intro: string
  /** read aloud by the browser's speech synthesis */
  transcript: string
  questions: MCQQuestion[]
}

export interface WritingTask {
  id: string
  part: string
  prompt: string
  minWords: number
  maxWords: number
  /** self-assessment checklist based on Cambridge marking criteria */
  checklist: string[]
}

export interface SpeakingTask {
  id: string
  part: string
  instructions: string
  /** questions the virtual examiner asks one by one */
  prompts: string[]
  /** suggested seconds to talk per prompt */
  secondsPerPrompt: number
}

export interface LevelContent {
  level: Level
  name: string
  cefr: string
  blurb: string
  color: string
  reading: ReadingTask[]
  useOfEnglish: UseOfEnglishTask[]
  listening: ListeningTask[]
  writing: WritingTask[]
  speaking: SpeakingTask[]
}
