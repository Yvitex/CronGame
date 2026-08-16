export default function WinScreen({ score, total, onRestart }) {
  return (
    <div className="screen win-screen">
      <h1 className="title-glitch" data-text="YOU ESCAPED">
        YOU ESCAPED
      </h1>
      <p>Ricardo never got close enough. All {total} expressions, decoded.</p>
      <p className="score-line">
        Final score: {score} / {total}
      </p>
      <div className="win-code">
        <p className="win-code-label">Proof of survival</p>
        <code className="win-code-value">cron_ricardo_code</code>
      </div>
      <button className="btn btn-start" onClick={onRestart}>
        Tempt Fate Again
      </button>
    </div>
  )
}
