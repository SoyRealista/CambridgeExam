import { useState } from 'react'
import type { MCQQuestion } from '../data/types'

interface Props {
  questions: MCQQuestion[]
  onFinished?: (score: number, total: number) => void
}

const LETTERS = ['A', 'B', 'C', 'D', 'E']

export function MCQBlock({ questions, onFinished }: Props) {
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [checked, setChecked] = useState(false)

  const allAnswered = questions.every((q) => answers[q.id] !== undefined)
  const score = questions.reduce(
    (acc, q) => acc + (answers[q.id] === q.answer ? 1 : 0),
    0,
  )

  function choose(qid: string, idx: number) {
    if (checked) return
    setAnswers((a) => ({ ...a, [qid]: idx }))
  }

  function check() {
    setChecked(true)
    onFinished?.(score, questions.length)
  }

  function reset() {
    setAnswers({})
    setChecked(false)
  }

  return (
    <div className="mcq">
      {questions.map((q, qi) => (
        <div key={q.id} className="question">
          <p className="question-text">
            <span className="q-num">{qi + 1}</span>
            {q.text}
          </p>
          <div className="options">
            {q.options.map((opt, oi) => {
              const selected = answers[q.id] === oi
              const isCorrect = oi === q.answer
              let cls = 'option'
              if (checked) {
                if (isCorrect) cls += ' correct'
                else if (selected) cls += ' wrong'
              } else if (selected) {
                cls += ' selected'
              }
              return (
                <button
                  key={oi}
                  className={cls}
                  onClick={() => choose(q.id, oi)}
                  disabled={checked}
                >
                  <span className="letter">{LETTERS[oi]}</span>
                  <span>{opt}</span>
                </button>
              )
            })}
          </div>
          {checked && q.explanation && (
            <p className="explanation">
              {answers[q.id] === q.answer ? '✅ ' : '💡 '}
              {q.explanation}
            </p>
          )}
        </div>
      ))}

      <div className="mcq-actions">
        {!checked ? (
          <button className="btn primary" onClick={check} disabled={!allAnswered}>
            {allAnswered ? 'Check answers' : 'Answer all questions to continue'}
          </button>
        ) : (
          <div className="result-bar">
            <span className="score-pill">
              Score: {score} / {questions.length}
            </span>
            <button className="btn ghost" onClick={reset}>
              Try again
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
