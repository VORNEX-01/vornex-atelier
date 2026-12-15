import { useRef } from 'react'
import { useReveal } from '../lib/useReveal'

const FEATURES = [
  ['01', 'Pattern-built silhouettes', 'Every garment is shaped from digital pattern pieces, assembled and draped in real time.'],
  ['02', 'Material with character', 'Jersey, rib knit, oxford, denim, silk and leather each carry a distinct surface, sheen and grain.'],
  ['03', 'Light that reveals detail', 'A layered studio setup brings out the folds, texture and movement of every piece.'],
]

export default function Craft() {
  const root = useRef()
  useReveal(root)
  return (
    <section id="craft" className="section craft" ref={root}>
      <div className="panel craft__panel">
        <p className="eyebrow" data-reveal>02 / MATERIAL & MOTION</p>
        <h2 className="display" data-reveal>
          Designed to move. <em>Made to be felt.</em>
        </h2>
        <p className="body" data-reveal>
          Beyond the product grid, every silhouette has room to breathe. Explore its construction, watch the fabric respond, and see the details from a new perspective.
        </p>
        <ul className="features">
          {FEATURES.map(([n, title, text]) => (
            <li key={n} data-reveal>
              <span className="features__n">{n}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
