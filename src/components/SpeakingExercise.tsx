import { useEffect, useRef, useState } from 'react'
import type { SpeakingTask, Level } from '../data/types'
import {
  speak,
  cancelSpeech,
  startRecording,
  recognitionSupported,
  speechSupported,
  type Recorder,
} from '../lib/speech'
import { assessSpeaking, type SpeakingScore } from '../lib/speakingFeedback'

interface PromptState {
  transcript: string
  score?: SpeakingScore
}

interface Props {
  task: SpeakingTask
  level: Level
  onComplete?: (scorePct: number) => void
}

export function SpeakingExercise({ task, level, onComplete }: Props) {
  const [idx, setIdx] = useState(0)
  const [recording, setRecording] = useState(false)
  const [liveText, setLiveText] = useState('')
  const [error, setError] = useState('')
  const [states, setStates] = useState<Record<number, PromptState>>({})

  const recorderRef = useRef<Recorder | null>(null)
  const startTimeRef = useRef<number>(0)
  const elapsedRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const reportedRef = useRef(false)
  const [elapsed, setElapsed] = useState(0)

  const canRecord = recognitionSupported()
  const canSpeak = speechSupported()
  const current = task.prompts[idx]
  const state = states[idx]

  useEffect(
    () => () => {
      cancelSpeech()
      recorderRef.current?.stop()
      if (elapsedRef.current) clearInterval(elapsedRef.current)
    },
    [],
  )

  function askQuestion() {
    if (!canSpeak) return
    speak(current, { rate: 0.95 })
  }

  function startTimer() {
    startTimeRef.current = Date.now()
    setElapsed(0)
    elapsedRef.current = setInterval(() => {
      setElapsed(Math.round((Date.now() - startTimeRef.current) / 1000))
    }, 250)
  }

  function stopTimer(): number {
    if (elapsedRef.current) clearInterval(elapsedRef.current)
    return (Date.now() - startTimeRef.current) / 1000
  }

  function beginRecording() {
    setError('')
    setLiveText('')
    cancelSpeech()
    const recorder = startRecording({
      onTranscript: (text) => setLiveText(text),
      onError: (msg) => {
        if (msg === 'no-speech') setError('No speech detected. Try speaking a little louder.')
        else if (msg === 'not-allowed')
          setError('Microphone access was blocked. Allow it in your browser settings.')
        else setError('Recording error: ' + msg)
      },
      onEnd: () => {
        const duration = stopTimer()
        setRecording(false)
        setLiveText((finalText) => {
          const transcript = finalText.trim()
          const score = transcript ? assessSpeaking(transcript, duration, level) : undefined
          setStates((s) => ({ ...s, [idx]: { transcript, score } }))
          if (score && !reportedRef.current) {
            reportedRef.current = true
            onComplete?.(Math.round((score.band / 5) * 100))
          }
          return finalText
        })
      },
    })
    if (!recorder) {
      setError('Could not start the microphone.')
      return
    }
    recorderRef.current = recorder
    setRecording(true)
    startTimer()
  }

  function stopRecording() {
    recorderRef.current?.stop()
  }

  function goTo(next: number) {
    cancelSpeech()
    recorderRef.current?.stop()
    setRecording(false)
    setLiveText('')
    setError('')
    setIdx(next)
  }

  return (
    <section className="card task-card speaking">
      <h4 className="part-label">{task.part}</h4>
      <p className="intro">{task.instructions}</p>

      <div className="speaking-progress">
        Question {idx + 1} of {task.prompts.length} · suggested {task.secondsPerPrompt}s
      </div>

      <div className="examiner-box">
        <div className="examiner-avatar">🎓</div>
        <div className="examiner-text">
          <span className="examiner-label">Examiner</span>
          <p>{current}</p>
          {canSpeak && (
            <button className="btn ghost small" onClick={askQuestion}>
              🔊 Hear the question
            </button>
          )}
        </div>
      </div>

      {!canRecord ? (
        <p className="warn">
          Voice recording isn’t supported in this browser. For the best speaking practice, open this
          page in <strong>Google Chrome</strong>. You can still read the question aloud and practise
          your answer.
        </p>
      ) : (
        <div className="record-zone">
          {!recording ? (
            <button className="record-btn" onClick={beginRecording}>
              🎤 Start speaking
            </button>
          ) : (
            <button className="record-btn recording" onClick={stopRecording}>
              ⏹ Stop ({elapsed}s)
            </button>
          )}

          {recording && (
            <div className="live-transcript">
              <span className="rec-dot" /> Listening… speak now
              <p>{liveText || '…'}</p>
            </div>
          )}

          {error && <p className="warn">{error}</p>}
        </div>
      )}

      {state?.score && (
        <div className="feedback">
          <div className="band">
            <span className="band-num">{state.score.band}</span>
            <span className="band-max">/5</span>
            <span className="band-label">{state.score.label}</span>
          </div>

          <div className="stats">
            <span>{state.score.words} words</span>
            <span>{state.score.durationSec}s</span>
            <span>{state.score.wordsPerMinute} wpm</span>
          </div>

          {state.score.positives.length > 0 && (
            <div className="fb-group good">
              <h5>What went well</h5>
              <ul>
                {state.score.positives.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
          )}

          {state.score.tips.length > 0 && (
            <div className="fb-group tips">
              <h5>How to improve</h5>
              <ul>
                {state.score.tips.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>
          )}

          <details className="transcript-details">
            <summary>Your answer (transcript)</summary>
            <p>{state.transcript}</p>
          </details>
        </div>
      )}

      <div className="nav-row">
        <button className="btn ghost" disabled={idx === 0} onClick={() => goTo(idx - 1)}>
          ← Previous
        </button>
        <button
          className="btn primary"
          disabled={idx === task.prompts.length - 1}
          onClick={() => goTo(idx + 1)}
        >
          Next question →
        </button>
      </div>
    </section>
  )
}
