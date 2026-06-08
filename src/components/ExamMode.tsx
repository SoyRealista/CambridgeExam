import { useEffect, useMemo, useRef, useState } from 'react'
import type { LevelContent } from '../data/types'
import { speak, cancelSpeech, speechSupported } from '../lib/speech'
import { dailyIndex } from '../lib/progress'

const LETTERS = ['A', 'B', 'C', 'D', 'E']
const EXAM_MINUTES = 12

interface ExamQuestion {
  id: string
  section: 'Reading' | 'Listening' | 'Use of English'
  text: string
  options: string[]
  answer: number
  explanation?: string
}

interface Props {
  level: LevelContent
  onComplete: (scorePct: number) => void
  onExit: () => void
}

export function ExamMode({ level, onComplete, onExit }: Props) {
  // Pick today's rotating tasks so the mock changes daily.
  const reading = level.reading[dailyIndex(level.reading.length)]
  const listening = level.listening[dailyIndex(level.listening.length)]
  const uoe = level.useOfEnglish[dailyIndex(level.useOfEnglish.length)]

  const questions: ExamQuestion[] = useMemo(() => {
    const qs: ExamQuestion[] = []
    reading.questions.forEach((q) =>
      qs.push({ ...q, section: 'Reading', id: 'ex-' + q.id }),
    )
    listening.questions.forEach((q) =>
      qs.push({ ...q, section: 'Listening', id: 'ex-' + q.id }),
    )
    uoe.items.forEach((it, i) =>
      qs.push({
        section: 'Use of English',
        id: `ex-${uoe.id}-${i}`,
        text: it.text.replace('____', '_____'),
        options: it.options,
        answer: it.answer,
        explanation: it.explanation,
      }),
    )
    return qs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level.level])

  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [submitted, setSubmitted] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(EXAM_MINUTES * 60)
  const [playing, setPlaying] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const reportedRef = useRef(false)

  const score = questions.reduce(
    (acc, q) => acc + (answers[q.id] === q.answer ? 1 : 0),
    0,
  )

  function finish() {
    if (timerRef.current) clearInterval(timerRef.current)
    cancelSpeech()
    setPlaying(false)
    setSubmitted(true)
    window.scrollTo({ top: 0 })
    if (!reportedRef.current) {
      reportedRef.current = true
      onComplete(Math.round((score / questions.length) * 100))
    }
  }

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          if (timerRef.current) clearInterval(timerRef.current)
          finish()
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
      cancelSpeech()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function playListening() {
    if (!speechSupported()) return
    setPlaying(true)
    speak(listening.transcript, { onEnd: () => setPlaying(false) })
  }

  const mins = Math.floor(secondsLeft / 60)
  const secs = secondsLeft % 60
  const answered = Object.keys(answers).length
  const allAnswered = answered === questions.length

  let currentSection = ''

  return (
    <div className="exam">
      <div className="exam-bar">
        <button className="btn ghost small" onClick={onExit}>
          ← Exit
        </button>
        <div className="exam-title">{level.name} · Mock exam</div>
        {!submitted ? (
          <div className={`exam-timer ${secondsLeft <= 60 ? 'low' : ''}`}>
            ⏱ {mins}:{String(secs).padStart(2, '0')}
          </div>
        ) : (
          <div className="exam-timer done">Finished</div>
        )}
      </div>

      {!submitted && (
        <p className="exam-progress">
          {answered} of {questions.length} answered
        </p>
      )}

      {submitted && (
        <div className="card exam-result">
          <h2>Your result</h2>
          <div className="big-score">
            {score} <span>/ {questions.length}</span>
          </div>
          <div className="score-pct">{Math.round((score / questions.length) * 100)}%</div>
          <p className="intro">
            Review your answers below — correct answers are in green, with explanations.
          </p>
          <div className="exam-result-actions">
            <button className="btn primary" onClick={onExit}>
              Back to {level.name}
            </button>
          </div>
        </div>
      )}

      {/* Reading passage */}
      <section className="card">
        <h3>Reading: {reading.title}</h3>
        <div className="passage">
          {reading.passage.split('\n').map((line, i) =>
            line.trim() === '' ? <br key={i} /> : <p key={i}>{line}</p>,
          )}
        </div>
      </section>

      {/* Listening audio */}
      <section className="card">
        <h3>Listening: {listening.title}</h3>
        {speechSupported() ? (
          <div className="audio-panel">
            <button className={`play-btn ${playing ? 'on' : ''}`} onClick={playListening}>
              {playing ? '🔊 Playing…' : '▶ Play audio'}
            </button>
            <span className="plays">You can replay as many times as you like.</span>
          </div>
        ) : (
          <p className="warn">Audio not supported here — the transcript is shown after submitting.</p>
        )}
        {submitted && <div className="passage transcript">{listening.transcript}</div>}
      </section>

      {/* Questions */}
      <section className="card">
        {questions.map((q, qi) => {
          const showHeader = q.section !== currentSection
          currentSection = q.section
          const selected = answers[q.id]
          return (
            <div key={q.id}>
              {showHeader && <h4 className="exam-section">{q.section}</h4>}
              <div className="question">
                <p className="question-text">
                  <span className="q-num">{qi + 1}</span>
                  {q.text}
                </p>
                <div className="options">
                  {q.options.map((opt, oi) => {
                    let cls = 'option'
                    if (submitted) {
                      if (oi === q.answer) cls += ' correct'
                      else if (selected === oi) cls += ' wrong'
                    } else if (selected === oi) cls += ' selected'
                    return (
                      <button
                        key={oi}
                        className={cls}
                        disabled={submitted}
                        onClick={() => setAnswers((a) => ({ ...a, [q.id]: oi }))}
                      >
                        <span className="letter">{LETTERS[oi]}</span>
                        <span>{opt}</span>
                      </button>
                    )
                  })}
                </div>
                {submitted && q.explanation && (
                  <p className="explanation">
                    {selected === q.answer ? '✅ ' : '💡 '}
                    {q.explanation}
                  </p>
                )}
              </div>
            </div>
          )
        })}

        {!submitted && (
          <div className="mcq-actions">
            <button className="btn primary" onClick={finish}>
              {allAnswered ? 'Submit exam' : `Submit (${questions.length - answered} unanswered)`}
            </button>
          </div>
        )}
      </section>
    </div>
  )
}
