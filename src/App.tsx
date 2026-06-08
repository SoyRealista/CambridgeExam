import { useState } from 'react'
import { levels, getLevel, skillMeta, skillOrder } from './data'
import type { Level, LevelContent, Skill } from './data/types'
import { ReadingExercise } from './components/ReadingExercise'
import { UseOfEnglishExercise } from './components/UseOfEnglishExercise'
import { ListeningExercise } from './components/ListeningExercise'
import { WritingExercise } from './components/WritingExercise'
import { SpeakingExercise } from './components/SpeakingExercise'
import { ExamMode } from './components/ExamMode'
import { cancelSpeech } from './lib/speech'
import {
  dailyIndex,
  getStats,
  isCompleted,
  recordCompletion,
  type Stats,
} from './lib/progress'

type View =
  | { name: 'home' }
  | { name: 'level'; level: Level }
  | { name: 'exercise'; level: Level; skill: Skill }
  | { name: 'exam'; level: Level }

function tasksFor(lc: LevelContent, skill: Skill): { id: string }[] {
  switch (skill) {
    case 'reading':
      return lc.reading
    case 'useOfEnglish':
      return lc.useOfEnglish
    case 'listening':
      return lc.listening
    case 'writing':
      return lc.writing
    case 'speaking':
      return lc.speaking
  }
}

export function App() {
  const [view, setView] = useState<View>({ name: 'home' })
  const [stats, setStats] = useState<Stats>(() => getStats())

  function navigate(v: View) {
    cancelSpeech()
    window.scrollTo({ top: 0 })
    setView(v)
  }

  function refreshStats() {
    setStats(getStats())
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
            {view.name === 'exam' && (
              <>
                <span>/</span>
                <span className="crumb-current">Mock exam</span>
              </>
            )}
          </nav>
        )}
      </header>

      <main className="content">
        {view.name === 'home' && (
          <Home stats={stats} onPick={(level) => navigate({ name: 'level', level })} />
        )}
        {view.name === 'level' && (
          <LevelPage
            level={view.level}
            onPickSkill={(skill) => navigate({ name: 'exercise', level: view.level, skill })}
            onExam={() => navigate({ name: 'exam', level: view.level })}
          />
        )}
        {view.name === 'exercise' && (
          <ExercisePage level={view.level} skill={view.skill} onProgress={refreshStats} />
        )}
        {view.name === 'exam' && (
          <ExamMode
            level={getLevel(view.level)!}
            onComplete={(pct) => {
              recordCompletion(view.level, 'reading', `${view.level}-exam`, pct)
              refreshStats()
            }}
            onExit={() => navigate({ name: 'level', level: view.level })}
          />
        )}
      </main>

      <footer className="footer">
        <p>
          Free practice tool · no account needed · your progress is saved in this browser only. Not
          affiliated with Cambridge Assessment English.
        </p>
      </footer>
    </div>
  )
}

function Home({ stats, onPick }: { stats: Stats; onPick: (level: Level) => void }) {
  return (
    <div className="home">
      <section className="hero">
        <h1>Practice for your Cambridge English exam</h1>
        <p className="lede">
          Interactive practice across all five skills — Reading, Use of English, Listening, Writing
          and Speaking. A fresh exercise every day. No sign-up, no cost.
        </p>
      </section>

      {stats.totalCompleted > 0 && (
        <section className="dashboard">
          <div className="stat">
            <span className="stat-num">🔥 {stats.streak}</span>
            <span className="stat-label">day streak</span>
          </div>
          <div className="stat">
            <span className="stat-num">{stats.totalCompleted}</span>
            <span className="stat-label">exercises done</span>
          </div>
          <div className="stat">
            <span className="stat-num">{stats.totalSessions}</span>
            <span className="stat-label">sessions</span>
          </div>
        </section>
      )}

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
            {stats.byLevel[lc.level] ? (
              <span className="start-link">✓ {stats.byLevel[lc.level]} done · continue →</span>
            ) : (
              <span className="start-link">Start practising →</span>
            )}
          </button>
        ))}
      </div>

      <section className="how">
        <h2 className="section-title">How it works</h2>
        <div className="how-grid">
          <div className="how-item">
            <span className="how-icon">📅</span>
            <h4>A new exercise daily</h4>
            <p>Seven exercises per skill, with today’s pick highlighted — a full week with no repeats.</p>
          </div>
          <div className="how-item">
            <span className="how-icon">🎤</span>
            <h4>Speaking with feedback</h4>
            <p>A virtual examiner asks questions; speak your answer and get instant feedback.</p>
          </div>
          <div className="how-item">
            <span className="how-icon">⏱</span>
            <h4>Timed mock exams</h4>
            <p>Combine Reading, Listening and Use of English against the clock, then review.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

function LevelPage({
  level,
  onPickSkill,
  onExam,
}: {
  level: Level
  onPickSkill: (skill: Skill) => void
  onExam: () => void
}) {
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

      <button className="exam-cta" onClick={onExam}>
        <span className="exam-cta-icon">⏱</span>
        <span>
          <strong>Take today’s mock exam</strong>
          <span className="exam-cta-sub">Reading + Listening + Use of English · 12 minutes</span>
        </span>
        <span className="exam-cta-go">Start →</span>
      </button>

      <h2 className="section-title">Choose a skill to practise</h2>
      <div className="skill-grid">
        {skillOrder.map((skill) => {
          const meta = skillMeta[skill]
          const tasks = tasksFor(lc, skill)
          const doneCount = tasks.filter((t) => isCompleted(t.id)).length
          return (
            <button key={skill} className="skill-card" onClick={() => onPickSkill(skill)}>
              <span className="skill-icon">{meta.icon}</span>
              <h3>{meta.label}</h3>
              <p>{meta.desc}</p>
              <span className="skill-count">
                {doneCount > 0 ? `${doneCount}/${tasks.length} done` : `${tasks.length} exercises`}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function ExercisePage({
  level,
  skill,
  onProgress,
}: {
  level: Level
  skill: Skill
  onProgress: () => void
}) {
  const lc = getLevel(level)
  const meta = skillMeta[skill]
  const tasks = lc ? tasksFor(lc, skill) : []
  const today = dailyIndex(tasks.length)
  const [index, setIndex] = useState(today)
  // bump to re-render completion ticks after recording
  const [, setTick] = useState(0)

  if (!lc) return null

  function complete(scorePct: number) {
    recordCompletion(level, skill, tasks[index].id, scorePct)
    onProgress()
    setTick((t) => t + 1)
  }

  // Force remount of the active exercise when switching index so internal
  // state (answers, recording) resets cleanly.
  const key = tasks[index].id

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

      <div className="exercise-picker">
        {tasks.map((t, i) => {
          const done = isCompleted(t.id)
          const isToday = i === today
          let cls = 'pick-chip'
          if (i === index) cls += ' active'
          if (done) cls += ' done'
          return (
            <button key={t.id} className={cls} onClick={() => setIndex(i)}>
              {done ? '✓ ' : ''}
              {i + 1}
              {isToday && <span className="today-tag">★</span>}
            </button>
          )
        })}
      </div>
      <p className="picker-hint">
        ★ = today’s recommended exercise · ✓ = completed
      </p>

      {skill === 'reading' && (
        <ReadingExercise key={key} task={lc.reading[index]} onComplete={complete} />
      )}
      {skill === 'useOfEnglish' && (
        <UseOfEnglishExercise key={key} task={lc.useOfEnglish[index]} onComplete={complete} />
      )}
      {skill === 'listening' && (
        <ListeningExercise key={key} task={lc.listening[index]} onComplete={complete} />
      )}
      {skill === 'writing' && (
        <WritingExercise key={key} task={lc.writing[index]} onComplete={complete} />
      )}
      {skill === 'speaking' && (
        <SpeakingExercise key={key} task={lc.speaking[index]} level={level} onComplete={complete} />
      )}
    </div>
  )
}
