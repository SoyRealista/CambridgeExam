import type { ReadingTask } from '../data/types'
import { MCQBlock } from './MCQBlock'

export function ReadingExercise({ tasks }: { tasks: ReadingTask[] }) {
  return (
    <div className="exercise">
      {tasks.map((task) => (
        <section key={task.id} className="card task-card">
          <h3>{task.title}</h3>
          <p className="intro">{task.intro}</p>
          <div className="passage">
            {task.passage.split('\n').map((line, i) =>
              line.trim() === '' ? <br key={i} /> : <p key={i}>{line}</p>,
            )}
          </div>
          <MCQBlock questions={task.questions} />
        </section>
      ))}
    </div>
  )
}
