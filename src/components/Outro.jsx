import { useRef } from 'react'
import { useReveal } from '../lib/useReveal'
import { scrollToId } from '../lib/scroll'

export default function Outro() {
  const root = useRef()
  useReveal(root)
  return (
    <section id="outro" className="section outro" ref={root}>
      <div className="outro__copy">
        <p className="eyebrow" data-reveal>04 / THE EXPERIENCE</p>
        <h2 className="display display--xl" data-reveal>
          Fashion, <em>in another dimension.</em>
        </h2>
        <div className="outro__cta" data-reveal>
          <button className="btn btn--solid" onClick={() => scrollToId('hero')}>Return to the rail <span aria-hidden="true">↗</span></button>
        </div>
      </div>
      <footer className="footer" data-reveal>
        <span className="footer__brand">VORNEX <i>ATELIER</i></span>
        <span>AN INTERACTIVE FASHION STUDY / 001</span>
        <span>React · Three.js · GSAP</span>
      </footer>
    </section>
  )
}
