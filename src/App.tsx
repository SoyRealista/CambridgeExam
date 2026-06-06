import { useState } from 'react'
import { levels, getLevel, skillMeta, skillOrder } from './data'
import type { Level, Skill } from './data/types'
import { ReadingExercise } from './components/ReadingExercise'
import { UseOfEnglishExercise } from './components/UseOfEnglishExercise'
import { ListeningExercise } from './components/ListeningExercise'
import { WritingExercise } from './components/WritingExercise'
import { SpeakingExercise } from './components/SpeakingExercise'
import { cancelSpeech } from './lib/speech'

type View =
  | { name: 'home' }
  | { name: 'level'; level: Level }
  | { name: 'exercise'; level: Level; skill: Skill }

function countItems(level: Level, skill: Skill): number {
  const lc = getLevel(level)
  if (!lc) return 0
  switch (skill) {
    case 'reading':
      return lc.reading.reduce((n, t) => n + t.questions.length, 0)
    case 'useOfEnglish':
      return lc.useOfEnglish.reduce((n, t) => n + t.items.length, 0)
    case 'listening':
      return lc.listening.reduce((n, t) => n + t.questions.length, 0)
    case 'writing':
      return lc.writing.length
    case 'speaking':
      return lc.speaking.reduce((n, t) => n + t.prompts.length, 0)
  }
}

export function App() {
  const [view, setView] = useState<View>({ name: 'home' })

  function navigate(v: View) {
    cancelSpeech()
    window.scrollTo({ top: 0 })
    setView(v)
  }

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={() => navigate({ name: 'home' })}>
          <span className="brand-mark">CT</span>
          <span className="brand-name">Cambridge Trainer</span>
        </button>
        {view.name !== 'home' && (
          <nav className="crumbs">
            <button onClick={() => navigate({ name: 'home' })}>Levels</button>
            <span>/</span>
            <button onClick={() => navigate({ name: 'level', level: view.level })}>
              {getLevel(view.level)?.name}
            </button>
            {view.name === 'exercise' && (
              <>
                <span>/</span>
                <span className="crumb-current">{skillMeta[view.skill].label}</span>
              </>
            )}
          </nav>
        )}
      </header>

      <main className="content">
        {view.name === 'home' && <Home onPick={(level) => navigate({ name: 'level', level })} />}
        {view.name === 'level' && (
          <LevelPage
            level={view.level}
            onPick={(skill) => navigate({ name: 'exercise', level: view.level, skill })}
          />
        )}
        {view.name === 'exercise' && <ExercisePage level={view.level} skill={view.skill} />}
      </main>

      <footer className="footer">
        <p>
          Free practice tool · no account needed · runs entirely in your browser. Not affiliated
          with Cambridge Assessment English.
        </p>
      </footer>
    </div>
  )
}

function Home({ onPick }: { onPick: (level: Level) => void }) {
  return (
    <div className="home">
      <section className="hero">
        <h1>Practice for your Cambridge English exam</h1>
        <p className="lede">
          Interactive practice across all five skills — Reading, Use of English, Listening,
          Writing and Speaking. Pick your level to begin. No sign-up, no cost.
        </p>
      </section>

      <h2 className="section-title">Choose your level</h2>
      <div className="level-grid">
        {levels.map((lc) => (
          <button
            key={lc.level}
            className="level-card"
            style={{ borderTopColor: lc.color }}
            onClick={() => onPick(lc.level)}
          >
            <div className="level-badge" style={{ background: lc.color }}>
              {lc.level}
            </div>
            <h3>{lc.name}</h3>
            <span className="cefr">{lc.cefr}</span>
            <p>{lc.blurb}</p>
            <span className="start-link">Start practising →</span>
          </button>
        ))}
      </div>

      <section className="how">
        <h2 className="section-title">How it works</h2>
        <div className="how-grid">
          <div className="how-item">
            <span className="how-icon">🎧</span>
            <h4>Real listening</h4>
            <p>Audio is generated live by your browser — adjustable speed, replay as you like.</p>
          </div>
          <div className="how-item">
            <span className="how-icon">🎤</span>
            <h4>Speaking with feedback</h4>
            <p>A virtual examiner asks questions; speak your answer and get instant feedback.</p>
          </div>
          <div className="how-item">
            <span className="how-icon">✅</span>
            <h4>Instant marking</h4>
            <p>Every answer is checked immediately with clear explanations.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

function LevelPage({ level, onPick }: { level: Level; onPick: (skill: Skill) => void }) {
  const lc = getLevel(level)
  if (!lc) return null
  return (
    <div className="level-page">
      <div className="level-header" style={{ borderColor: lc.color }}>
        <div className="level-badge big" style={{ background: lc.color }}>
          {lc.level}
        </div>
        <div>
          <h1>{lc.name}</h1>
          <span className="cefr">{lc.cefr}</span>
          <p>{lc.blurb}</p>
        </div>
      </div>

      <h2 className="section-title">Choose a skill to practise</h2>
      <div className="skill-grid">
        {skillOrder.map((skill) => {
          const meta = skillMeta[skill]
          const n = countItems(level, skill)
          return (
            <button key={skill} className="skill-card" onClick={() => onPick(skill)}>
              <span className="skill-icon">{meta.icon}</span>
              <h3>{meta.label}</h3>
              <p>{meta.desc}</p>
              <span className="skill-count">
                {skill === 'writing'
                  ? `${n} task${n === 1 ? '' : 's'}`
                  : skill === 'speaking'
                    ? `${n} question${n === 1 ? '' : 's'}`
                    : `${n} question${n === 1 ? '' : 's'}`}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function ExercisePage({ level, skill }: { level: Level; skill: Skill }) {
  const lc = getLevel(level)
  if (!lc) return null
  const meta = skillMeta[skill]
  return (
    <div className="exercise-page">
      <div className="exercise-header">
        <span className="skill-icon">{meta.icon}</span>
        <div>
          <h1>
            {meta.label} <span className="muted">· {lc.name}</span>
          </h1>
          <p>{meta.desc}</p>
        </div>
      </div>

      {skill === 'reading' && <ReadingExercise tasks={lc.reading} />}
      {skill === 'useOfEnglish' && <UseOfEnglishExercise tasks={lc.useOfEnglish} />}
      {skill === 'listening' && <ListeningExercise tasks={lc.listening} />}
      {skill === 'writing' && <WritingExercise tasks={lc.writing} />}
      {skill === 'speaking' && <SpeakingExercise tasks={lc.speaking} level={level} />}
    </div>
  )
}
