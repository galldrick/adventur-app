import './SafariBar.css'

/** Stands in for Safari's address bar on a desktop. On a phone the real one is there, so it's hidden. */
export function SafariBar({ address }: { address: string }) {
  return <div className="safari-bar type-label" aria-hidden>{address}</div>
}
