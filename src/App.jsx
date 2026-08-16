import { useCallback, useEffect, useRef, useState } from 'react'
import { QUESTIONS } from './data/questions'
import { shuffle } from './utils/shuffle'
import { playTick, playWrongBuzz, playCorrectChime, playJumpscareSting, playGameStartScream } from './utils/sound'
import StartScreen from './components/StartScreen'
import GameScreen from './components/GameScreen'
import RicardoCreep from './components/RicardoCreep'
import GameOverScreen from './components/GameOverScreen'
import WinScreen from './components/WinScreen'
import LockedScreen from './components/LockedScreen'
import './App.css'

const TOTAL_QUESTIONS = QUESTIONS.length
const baseTimeFor = (index) => TOTAL_QUESTIONS - index
const LOCK_KEY = 'cronOfTheDamned:permaLost'

export default function App() {
  const [phase, setPhase] = useState(() =>
    localStorage.getItem(LOCK_KEY) === 'true' ? 'locked' : 'start'
  ) // start | playing | gameover | win | locked
  const [qIndex, setQIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState(baseTimeFor(0))
  const [choices, setChoices] = useState(() => shuffle(QUESTIONS[0].choices))
  const [score, setScore] = useState(0)
  const [wrongFlash, setWrongFlash] = useState(false)
  const [lockedWrong, setLockedWrong] = useState(null)

  const lastTickSecond = useRef(null)
  const intervalRef = useRef(null)

  const baseTime = baseTimeFor(qIndex)

  const startGame = useCallback(() => {
    playGameStartScream()
    setScore(0)
    setQIndex(0)
    setTimeLeft(baseTimeFor(0))
    setChoices(shuffle(QUESTIONS[0].choices))
    setLockedWrong(null)
    lastTickSecond.current = null
    setPhase('playing')
  }, [])

  // countdown ticker
  useEffect(() => {
    if (phase !== 'playing') return
    intervalRef.current = setInterval(() => {
      setTimeLeft((t) => Math.max(0, t - 0.1))
    }, 100)
    return () => clearInterval(intervalRef.current)
  }, [phase])

  // reset per-question state when qIndex changes
  useEffect(() => {
    if (phase !== 'playing') return
    setTimeLeft(baseTimeFor(qIndex))
    setChoices(shuffle(QUESTIONS[qIndex].choices))
    setLockedWrong(null)
    lastTickSecond.current = null
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qIndex])

  // detect time-out
  useEffect(() => {
    if (phase !== 'playing') return
    if (timeLeft <= 0) {
      clearInterval(intervalRef.current)
      playJumpscareSting()
      localStorage.setItem(LOCK_KEY, 'true')
      setPhase('gameover')
      return
    }
    const creepWindow = Math.max(2, Math.min(6, baseTime * 0.4))
    if (timeLeft <= creepWindow) {
      const sec = Math.ceil(timeLeft)
      if (sec !== lastTickSecond.current) {
        lastTickSecond.current = sec
        const intensity = 1 - timeLeft / creepWindow
        playTick(intensity)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, phase])

  const handleAnswer = useCallback(
    (choiceText) => {
      if (phase !== 'playing') return
      const correctText = QUESTIONS[qIndex].choices[0]
      if (choiceText === correctText) {
        playCorrectChime()
        setScore((s) => s + 1)
        if (qIndex + 1 >= TOTAL_QUESTIONS) {
          setPhase('win')
        } else {
          setQIndex((i) => i + 1)
        }
      } else {
        playWrongBuzz()
        setWrongFlash(true)
        setLockedWrong(choiceText)
        setTimeout(() => setWrongFlash(false), 350)
        setTimeout(() => setLockedWrong(null), 600)
        setTimeLeft((t) => t / 2)
      }
    },
    [phase, qIndex]
  )

  const creepWindow = Math.max(2, Math.min(6, baseTime * 0.4))
  const creepProgress =
    phase === 'playing' && timeLeft <= creepWindow
      ? Math.min(1, Math.max(0, (creepWindow - timeLeft) / creepWindow))
      : 0

  return (
    <div className={`app-root ${wrongFlash ? 'flash-wrong' : ''}`}>
      <div className="crt-overlay" />
      <div className="vignette" style={{ opacity: 0.35 + creepProgress * 0.5 }} />

      {phase === 'locked' && <LockedScreen />}

      {phase === 'start' && <StartScreen onStart={startGame} totalQuestions={TOTAL_QUESTIONS} />}

      {phase === 'playing' && (
        <GameScreen
          question={QUESTIONS[qIndex]}
          choices={choices}
          qNumber={qIndex + 1}
          totalQuestions={TOTAL_QUESTIONS}
          timeLeft={timeLeft}
          baseTime={baseTime}
          score={score}
          onAnswer={handleAnswer}
          lockedWrong={lockedWrong}
          dread={creepProgress}
        />
      )}

      {phase === 'gameover' && <GameOverScreen score={score} total={TOTAL_QUESTIONS} />}

      {phase === 'win' && <WinScreen score={score} total={TOTAL_QUESTIONS} onRestart={startGame} />}

      {phase === 'playing' && <RicardoCreep progress={creepProgress} />}
    </div>
  )
}
