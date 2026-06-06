import { useEffect, useState } from 'react'
import type { ListeningTask } from '../data/types'
import { MCQBlock } from './MCQBlock'
import { speak, cancelSpeech, speechSupported } from '../lib/speech'

function ListeningCard({ task }: { task: ListeningTask }) {
  const [playing, setPlaying] = useState(false)
  const [plays, setPlays] = useState(0)
  const [showScript, setShowScript] = useState(false)
  const [slow, setSlow] = useState(false)
  const supported = speechSupported()

  useEffect(() => () => cancelSpeech(), [])

  function play() {
    if (!supported) return
    setPlaying(true)
    setPlays((p) => p + 1)
    speak(task.transcript, {
      rate: slow ? 0.8 : 1,
      onEnd: () => setPlaying(false),
    })
  }

  function stop() {
    cancelSpeech()
    setPlaying(false)
  }

  return (
    <section className="card task-card">
      <h3>{task.title}</h3>
      <p className="intro">{task.intro}</p>

      {supported ? (
        <div className="audio-panel">
          <button className={`play-btn ${playing ? 'on' : ''}`} onClick={playing ? stop : play}>
            {playing ? '⏹ Stop' : plays === 0 ? '▶ Play audio' : '▶ Play again'}
          </button>
          <label className="slow-toggle">
            <input
              type="checkbox"
              checked={slow}
              onChange={(e) => setSlow(e.target.checked)}
            />
            Slower speed
          </label>
          {plays > 0 && <span className="plays">Played {plays}×</span>}
        </div>
      ) : (
        <p className="warn">
          Your browser does not support audio playback. Read the transcript below instead.
        </p>
      )}

      <MCQBlock questions={task.questions} />

      <button className="link-btn" onClick={() => setShowScript((s) => !s)}>
        {showScript ? 'Hide transcript' : 'Show transcript'}
      </button>
      {showScript && <div className="passage transcript">{task.transcript}</div>}
    </section>
  )
}

export function ListeningExercise({ tasks }: { tasks: ListeningTask[] }) {
  return (
    <div className="exercise">
      {tasks.map((task) => (
        <ListeningCard key={task.id} task={task} />
      ))}
    </div>
  )
}
