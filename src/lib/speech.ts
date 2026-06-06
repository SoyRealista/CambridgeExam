// Thin wrappers around the browser's free, native speech APIs.
// No external services, no API keys, no token cost.

export function speechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

let cachedVoices: SpeechSynthesisVoice[] = []

function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    const existing = window.speechSynthesis.getVoices()
    if (existing.length) {
      cachedVoices = existing
      resolve(existing)
      return
    }
    const handler = () => {
      cachedVoices = window.speechSynthesis.getVoices()
      resolve(cachedVoices)
    }
    window.speechSynthesis.onvoiceschanged = handler
    // Fallback in case the event never fires.
    setTimeout(() => resolve(window.speechSynthesis.getVoices()), 500)
  })
}

function pickEnglishVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  return (
    voices.find((v) => /en[-_]GB/i.test(v.lang)) ||
    voices.find((v) => /^en/i.test(v.lang)) ||
    voices[0]
  )
}

export interface SpeakOptions {
  rate?: number
  onEnd?: () => void
  onStart?: () => void
}

export async function speak(text: string, opts: SpeakOptions = {}): Promise<void> {
  if (!speechSupported()) return
  cancelSpeech()
  if (!cachedVoices.length) await loadVoices()
  const utter = new SpeechSynthesisUtterance(text)
  const voice = pickEnglishVoice(cachedVoices)
  if (voice) {
    utter.voice = voice
    utter.lang = voice.lang
  } else {
    utter.lang = 'en-GB'
  }
  utter.rate = opts.rate ?? 1
  if (opts.onStart) utter.onstart = opts.onStart
  if (opts.onEnd) utter.onend = opts.onEnd
  window.speechSynthesis.speak(utter)
}

export function cancelSpeech(): void {
  if (speechSupported()) window.speechSynthesis.cancel()
}

// ---- Speech recognition (speaking practice) -------------------------------

type SpeechRecognitionLike = {
  lang: string
  continuous: boolean
  interimResults: boolean
  start: () => void
  stop: () => void
  onresult: ((e: any) => void) | null
  onerror: ((e: any) => void) | null
  onend: (() => void) | null
}

function getRecognitionCtor(): (new () => SpeechRecognitionLike) | null {
  const w = window as any
  return w.SpeechRecognition || w.webkitSpeechRecognition || null
}

export function recognitionSupported(): boolean {
  return typeof window !== 'undefined' && getRecognitionCtor() !== null
}

export interface Recorder {
  stop: () => void
}

export interface RecorderHandlers {
  onTranscript: (text: string, isFinal: boolean) => void
  onError: (message: string) => void
  onEnd: () => void
}

export function startRecording(handlers: RecorderHandlers): Recorder | null {
  const Ctor = getRecognitionCtor()
  if (!Ctor) return null
  const rec = new Ctor()
  rec.lang = 'en-GB'
  rec.continuous = true
  rec.interimResults = true

  let finalText = ''
  rec.onresult = (e: any) => {
    let interim = ''
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const chunk = e.results[i][0].transcript
      if (e.results[i].isFinal) finalText += chunk + ' '
      else interim += chunk
    }
    handlers.onTranscript((finalText + interim).trim(), false)
  }
  rec.onerror = (e: any) => {
    handlers.onError(e?.error || 'recognition-error')
  }
  rec.onend = () => {
    handlers.onTranscript(finalText.trim(), true)
    handlers.onEnd()
  }
  try {
    rec.start()
  } catch {
    return null
  }
  return { stop: () => rec.stop() }
}
