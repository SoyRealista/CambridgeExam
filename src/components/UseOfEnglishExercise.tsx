import type { UseOfEnglishTask, MCQQuestion } from '../data/types'
import { MCQBlock } from './MCQBlock'

// Convert each gap item into an MCQ where the sentence shows the gap.
function toQuestions(task: UseOfEnglishTask): MCQQuestion[] {
  return task.items.map((item, i) => ({
    id: `${task.id}-${i}`,
    text: item.text.replace('____', '_____'),
    options: item.options,
    answer: item.answer,
    explanation: item.explanation,
  }))
}

export function UseOfEnglishExercise({ tasks }: { tasks: UseOfEnglishTask[] }) {
  return (
    <div className="exercise">
      {tasks.map((task) => (
        <section key={task.id} className="card task-card">
          <h3>{task.title}</h3>
          <p className="intro">{task.instructions}</p>
          <MCQBlock questions={toQuestions(task)} />
        </section>
      ))}
    </div>
  )
}
