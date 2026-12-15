import { useState } from 'react'
import { LESSONS } from '../lessons'

export function Learn() {
  const [n, setN] = useState(0)
  const { title, Body } = LESSONS[n]
  const open = (i: number) => { setN(i); window.scrollTo(0, 0) }
  return (
    <div className="learn">
      <ol className="lesson-list">
        {LESSONS.map((l, i) => (
          <li key={l.title}><button aria-current={i === n ? 'true' : undefined} onClick={() => open(i)}><span>{i + 1}</span>{l.title}</button></li>
        ))}
      </ol>
      <article className="lesson" key={n}>
        <h2>{title}</h2>
        <Body />
        <div className="lesson-nav">
          {n > 0 && <button onClick={() => open(n - 1)}>Back: {LESSONS[n - 1].title}</button>}
          {n < LESSONS.length - 1 && <button className="primary" onClick={() => open(n + 1)}>Next: {LESSONS[n + 1].title}</button>}
        </div>
      </article>
    </div>
  )
}
