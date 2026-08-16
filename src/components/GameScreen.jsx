export default function GameScreen({
  question,
  choices,
  qNumber,
  totalQuestions,
  timeLeft,
  baseTime,
  score,
  onAnswer,
  lockedWrong,
  dread,
}) {
  const pct = Math.max(0, Math.min(100, (timeLeft / baseTime) * 100))
  const critical = timeLeft <= Math.max(2, baseTime * 0.3)

  return (
    <div className="screen game-screen" style={{ '--dread': dread }}>
      <div className="hud">
        <span className="hud-item">
          Question {qNumber} / {totalQuestions}
        </span>
        <span className="hud-item">Score: {score}</span>
      </div>

      <div className={`timer-bar-wrap ${critical ? 'timer-critical' : ''}`}>
        <div className="timer-bar" style={{ width: `${pct}%` }} />
        <span className="timer-label">{timeLeft.toFixed(1)}s</span>
      </div>

      <div className="cron-card">
        <p className="cron-hint">This Quartz.NET expression will fire when...</p>
        <pre className="cron-expr">{question.expr}</pre>
      </div>

      <div className="choices">
        {choices.map((choice) => (
          <button
            key={choice}
            className={`choice-btn ${lockedWrong === choice ? 'choice-wrong' : ''}`}
            onClick={() => onAnswer(choice)}
          >
            {choice}
          </button>
        ))}
      </div>
    </div>
  )
}
