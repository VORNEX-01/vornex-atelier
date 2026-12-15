import { useCloset } from '../store/useCloset'
import { scrollToId } from '../lib/scroll'

const LINKS = [
  ['hero', 'Rail'],
  ['craft', 'Craft'],
  ['collection', 'Collection'],
  ['outro', 'Visit'],
]

export default function Header() {
  const section = useCloset((s) => s.section)
  const bag = useCloset((s) => s.bag.length)
  const ready = useCloset((s) => s.ready)
  const inspecting = useCloset((s) => s.selected !== null)

  return (
    <header className={`header ${ready ? 'is-ready' : ''} ${inspecting ? 'is-dim' : ''}`}>
      <button className="brand" onClick={() => scrollToId('hero')} aria-label="VORNEX Atelier, back to top">
        <span className="brand__mark" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M4 5.5 12 19l8-13.5M7.1 10.8h9.8" /></svg>
        </span>
        <span className="brand__lockup">
          <span className="brand__name">VORNEX</span>
          <span className="brand__sub">ATELIER / 001</span>
        </span>
      </button>
      <nav className="nav" aria-label="Sections">
        {LINKS.map(([id, label]) => (
          <button key={id} className={section === id ? 'is-active' : ''} onClick={() => scrollToId(id)}>
            {label}
          </button>
        ))}
      </nav>
      <div className="bag" aria-live="polite">
        Bag <span className="bag__count">{String(bag).padStart(2, '0')}</span>
      </div>
    </header>
  )
}
