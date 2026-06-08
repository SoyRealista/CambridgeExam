import type { ReadingTask } from '../data/types'
import { MCQBlock } from './MCQBlock'

interface Props {
  task: ReadingTask
  onComplete?: (scorePct: number) => void
}

export function ReadingExercise({ task, onComplete }: Props) {
  return (
    <section className="card task-card">
      <h3>{task.title}</h3>
      <p className="intro">{task.intro}</p>
      <div className="passage">
        {task.passage.split('\n').map((line, i) =>
          line.trim() === '' ? <br key={i} /> : <p key={i}>{line}</p>,
        )}
      </div>
      <MCQBlock
        questions={task.questions}
        onFinished={(s, t) => onComplete?.(Math.round((s / t) * 100))}
      />
    </section>
  )
}
