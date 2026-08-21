/**
 * Infinite ticker. The word list is rendered twice so the -100% keyframe
 * lands exactly where the second copy starts — no visible seam.
 */
export default function Marquee({ words, alt = false }) {
  const track = (
    <div className="marquee-track" aria-hidden="true">
      {words.map((w, i) => (
        <span className="marquee-item" key={`${w}-${i}`}>
          {w}
          <span className="marquee-star">✳</span>
        </span>
      ))}
    </div>
  )

  return (
    <div className={`marquee ${alt ? 'alt' : ''}`.trim()}>
      {track}
      {track}
    </div>
  )
}
