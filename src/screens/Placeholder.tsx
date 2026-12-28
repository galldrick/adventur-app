import './Placeholder.css'

const photos = ['champ', 'chips', 'flash', 'run']

/** Temporary home page so the published site can be tested. Replaced by Welcome in Phase 3. */
export function Placeholder() {
  return (
    <main className="placeholder">
      <h1 className="placeholder__title">Adventur prototype</h1>
      <p className="placeholder__text">The set-up works. Screens are coming next.</p>
      <div className="placeholder__photos">
        {photos.map((name) => (
          <img
            key={name}
            className="placeholder__photo"
            src={`${import.meta.env.BASE_URL}images/${name}.jpg`}
            alt=""
          />
        ))}
      </div>
    </main>
  )
}
