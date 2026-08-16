export default function StartScreen({ onStart, totalQuestions }) {
  return (
    <div className="screen start-screen">
      <h1 className="title-glitch" data-text="CRON OF THE DAMNED">
        CRON OF THE DAMNED
      </h1>
      <p className="subtitle">a Quartz.NET scheduling nightmare</p>

      <div className="rules-box">
        <p>
          <strong>{totalQuestions}</strong> cron expressions stand between you and the exit.
        </p>
        <p>You have 20 seconds for the first one. Every question after gives you one second less.</p>
        <p className="warn">Answer wrong, and your remaining time is cut in half.</p>
        <p className="warn">Something is waiting in the dark for the clock to hit zero.</p>
      </div>

      <button className="btn btn-start" onClick={onStart}>
        Begin the Trial
      </button>
    </div>
  )
}
