import { useEffect, useState } from 'react'

export default function GameOverScreen({ score, total }) {
  const [showAftermath, setShowAftermath] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setShowAftermath(true), 2200)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="screen jumpscare-screen">
      <img src="/ricardo.gif" alt="" className="jumpscare-img" />
      {showAftermath && (
        <div className="aftermath">
          <h1 className="title-glitch" data-text="TIME'S UP">
            TIME&apos;S UP
          </h1>
          <p>Ricardo caught you on question {score + 1}.</p>
          <p>
            You answered <strong>{score}</strong> / {total} correctly before the dark took you.
          </p>
          <p className="permadeath">There is no retry. This trial is over — for you, forever.</p>
        </div>
      )}
    </div>
  )
}
