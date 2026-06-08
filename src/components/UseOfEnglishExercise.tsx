import type { UseOfEnglishTask, MCQQuestion } from '../data/types'
import { MCQBlock } from './MCQBlock'

function toQuestions(task: UseOfEnglishTask): MCQQuestion[] {
  return task.items.map((item, i) => ({
    id: `${task.id}-${i}`,
    text: item.text.replace('____', '_____'),
    options: item.options,
    answer: item.answer,
    explanation: item.explanation,
  }))
}

interface Props {
  task: UseOfEnglishTask
  onComplete?: (scorePct: number) => void
}

export function UseOfEnglishExercise({ task, onComplete }: Props) {
  return (
    <section className="card task-card">
      <h3>{task.title}</h3>
      <p className="intro">{task.instructions}</p>
      <MCQBlock
        questions={toQuestions(task)}
        onFinished={(s, t) => onComplete?.(Math.round((s / t) * 100))}
      />
    </section>
  )
}
