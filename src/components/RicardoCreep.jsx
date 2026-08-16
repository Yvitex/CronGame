export default function RicardoCreep({ progress }) {
  if (progress <= 0) return null

  // creeps in from fully offscreen to about 55% revealed — never a full entrance
  const translate = 100 - progress * 55
  const opacity = Math.min(1, progress * 1.3)
  const grayscale = Math.max(0, 1 - progress)
  const jitter = progress > 0.6

  return (
    <div
      className={`ricardo-creep ${jitter ? 'ricardo-jitter' : ''}`}
      style={{
        transform: `translate(${translate}%, -50%)`,
        opacity,
        filter: `grayscale(${grayscale}) contrast(${1 + progress * 0.5}) brightness(${0.4 + progress * 0.6})`,
      }}
    >
      <img src="/ricardo.png" alt="" draggable={false} />
    </div>
  )
}
