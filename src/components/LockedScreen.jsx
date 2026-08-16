export default function LockedScreen() {
  return (
    <div className="screen locked-screen">
      <img src="/ricardo.png" alt="" className="locked-img" draggable={false} />
      <h1 className="title-glitch" data-text="YOU ALREADY LOST">
        YOU ALREADY LOST
      </h1>
      <p>Ricardo already caught you once. There is no retry.</p>
      <p className="permadeath">Closing this tab won&apos;t save you either.</p>
    </div>
  )
}
