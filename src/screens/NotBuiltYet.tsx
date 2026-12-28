import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { StatusBar } from '../components/StatusBar'
import { TopNav } from '../components/TopNav'
import { useGoBack } from '../components/useGoBack'
import type { PrototypeState } from '../state/prototype'
import { usePrototype } from '../state/PrototypeProvider'
import { screens, type ScreenEntry } from './registry'
import './NotBuiltYet.css'

/** Some addresses show different screens depending on who's looking, e.g. signed in or out. */
function matches(screen: ScreenEntry, state: PrototypeState) {
  return Object.entries(screen.needs ?? {}).every(
    ([key, value]) => typeof value === 'object' || state[key as keyof PrototypeState] === value,
  )
}

/** Stands in for screens from later phases, so every jump link already leads somewhere. */
export function NotBuiltYet() {
  const { state } = usePrototype()
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const goBack = useGoBack()
  const here = screens.filter((s) => s.path === pathname + search)
  const screen = here.find((s) => matches(s, state)) ?? here[0]

  if (!screen) return <Navigate to="/" replace />
  return (
    <>
      <StatusBar />
      <main className="not-built">
        <TopNav title={screen.flow} onLeft={goBack} />
        <h1 className="type-t2">{screen.name}</h1>
        <p className="not-built__text type-callout">
          This screen arrives in Phase {screen.phase}.
        </p>
        <Button variant="soft" onClick={() => navigate('/proto')}>Prototype menu</Button>
      </main>
    </>
  )
}
