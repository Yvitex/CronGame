let ctx = null

function getCtx() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)()
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

export function playTick(intensity = 0) {
  try {
    const c = getCtx()
    const clamped = Math.min(1, Math.max(0, intensity))
    // grows from a faint pulse to a chest-thumping pound as time nears zero
    const peakGain = 0.08 + Math.pow(clamped, 1.6) * 0.85
    const freq = 90 - clamped * 30 // deepens slightly as the dread ramps up

    const beat = (offset, gainMul, freqMul) => {
      const osc = c.createOscillator()
      const gain = c.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq * freqMul
      const start = c.currentTime + offset
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(peakGain * gainMul, start + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.16)
      osc.connect(gain)
      gain.connect(c.destination)
      osc.start(start)
      osc.stop(start + 0.18)
    }

    beat(0, 0.85, 1) // "lub"
    beat(0.14, 1, 0.85) // "dub" — deeper and louder
  } catch {
    /* audio unavailable */
  }
}

export function playWrongBuzz() {
  try {
    const c = getCtx()
    const osc = c.createOscillator()
    const gain = c.createGain()
    osc.type = 'sawtooth'
    osc.frequency.setValueAtTime(180, c.currentTime)
    osc.frequency.exponentialRampToValueAtTime(60, c.currentTime + 0.4)
    gain.gain.setValueAtTime(0.2, c.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.4)
    osc.connect(gain)
    gain.connect(c.destination)
    osc.start()
    osc.stop(c.currentTime + 0.4)
  } catch {
    /* audio unavailable */
  }
}

export function playCorrectChime() {
  try {
    const c = getCtx()
    ;[660, 880].forEach((freq, i) => {
      const osc = c.createOscillator()
      const gain = c.createGain()
      osc.type = 'triangle'
      osc.frequency.value = freq
      const start = c.currentTime + i * 0.08
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(0.12, start + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.2)
      osc.connect(gain)
      gain.connect(c.destination)
      osc.start(start)
      osc.stop(start + 0.22)
    })
  } catch {
    /* audio unavailable */
  }
}

export function playGameStartScream() {
  try {
    const audio = new Audio('/scream.mp3')
    audio.volume = 1
    audio.play().catch(() => {
      /* blocked until user interaction; this fires from a click handler anyway */
    })
  } catch {
    /* audio unavailable */
  }
}

export function playJumpscareSting() {
  try {
    const audio = new Audio('/yeah_boii.mp3')
    audio.volume = 1
    audio.play().catch(() => {
      /* blocked until user interaction; jumpscare only fires after clicks anyway */
    })
  } catch {
    /* audio unavailable */
  }
}
