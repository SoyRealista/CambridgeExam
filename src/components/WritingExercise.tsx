import { useMemo, useState } from 'react'
import type { WritingTask } from '../data/types'

function WritingCard({ task }: { task: WritingTask }) {
  const [text, setText] = useState('')
  const [done, setDone] = useState<Record<number, boolean>>({})

  const words = useMemo(() => {
    const t = text.trim()
    return t ? t.split(/\s+/).length : 0
  }, [text])

  const within = words >= task.minWords && words <= task.maxWords
  const countClass = words === 0 ? '' : within ? 'ok' : 'off'

  return (
    <section className="card task-card">
      <h4 className="part-label">{task.part}</h4>
      <div className="prompt">
        {task.prompt.split('\n').map((line, i) =>
          line.trim() === '' ? <br key={i} /> : <p key={i}>{line}</p>,
        )}
      </div>

      <textarea
        className="writing-area"
        placeholder="Write your answer here…"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={10}
      />

      <div className="writing-meta">
        <span className={`word-count ${countClass}`}>
          {words} words · target {task.minWords}–{task.maxWords}
        </span>
        {words > 0 && (
          <span className="hint">
            {within
              ? '✅ Within the recommended length'
              : words < task.minWords
                ? `Add ${task.minWords - words} more words`
                : `Cut ${words - task.maxWords} words`}
          </span>
        )}
      </div>

      <div className="checklist">
        <h5>Self-check (Cambridge criteria)</h5>
        {task.checklist.map((item, i) => (
          <label key={i} className={`check-item ${done[i] ? 'ticked' : ''}`}>
            <input
              type="checkbox"
              checked={!!done[i]}
              onChange={(e) => setDone((d) => ({ ...d, [i]: e.target.checked }))}
            />
            <span>{item}</span>
          </label>
        ))}
      </div>
    </section>
  )
}

export function WritingExercise({ tasks }: { tasks: WritingTask[] }) {
  return (
    <div className="exercise">
      {tasks.map((task) => (
        <WritingCard key={task.id} task={task} />
      ))}
    </div>
  )
}
