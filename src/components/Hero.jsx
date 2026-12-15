import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useCloset } from '../store/useCloset'
import { scrollToId } from '../lib/scroll'
import { garments } from '../data/garments'

export default function Hero() {
  const root = useRef()
  const ready = useCloset((s) => s.ready)

  useGSAP(
    () => {
      if (!ready) {
        gsap.set('[data-hero]', { autoAlpha: 0, y: 24 })
        gsap.set('.hero__line > span', { yPercent: 115 })
        return
      }
      gsap
        .timeline({ delay: 0.5 })
        .to('.hero__line > span', { yPercent: 0, duration: 1.4, ease: 'expo.out', stagger: 0.1 })
        .to('[data-hero]', { autoAlpha: 1, y: 0, duration: 1, ease: 'expo.out', stagger: 0.08 }, '-=1.1')
    },
    { scope: root, dependencies: [ready] },
  )

  const pull = () => {
    const st = useCloset.getState()
    st.select(st.active)
  }

  return (
    <section id="hero" className="section hero" ref={root}>
      <div className="hero__top" data-hero>
        <span>VORNEX ATELIER / VOL. 01</span>
        <span>{String(garments.length).padStart(2, '0')} silhouettes · Live 3D</span>
      </div>
      <div className="hero__copy">
        <p className="hero__kicker" data-hero>THE FUTURE OF FEELING FASHION</p>
        <h1 className="hero__title">
          <span className="hero__line"><span>The Digital</span></span>
          <span className="hero__line"><span><em>Atelier.</em></span></span>
        </h1>
        <p className="hero__lede" data-hero>
          A new way to experience what you wear. Explore the silhouettes, move each piece through the light, and get closer to every detail.
        </p>
        <div className="hero__cta" data-hero>
          <button className="btn btn--solid" onClick={pull}>Explore the rail <span aria-hidden="true">↗</span></button>
          <button className="btn btn--ghost" onClick={() => scrollToId('craft')}>
            Discover the craft <span aria-hidden="true">↓</span>
          </button>
        </div>
      </div>
      <div className="hero__edition" data-hero aria-hidden="true">
        <span>01 — {String(garments.length).padStart(2, '0')}</span>
        <span>AN INTERACTIVE FASHION STUDY</span>
      </div>
    </section>
  )
}
