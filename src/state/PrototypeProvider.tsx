import {
  createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode,
} from 'react'
import { initialState, type PrototypeState } from './prototype'
import { load, save } from './storage'

type Prototype = {
  state: PrototypeState
  /** Changes only the parts you pass, e.g. update({ signedIn: true }). */
  update: (changes: Partial<PrototypeState>) => void
  reset: () => void
}

const PrototypeContext = createContext<Prototype | null>(null)

export function PrototypeProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(load)
  useEffect(() => save(state), [state])

  const update = useCallback(
    (changes: Partial<PrototypeState>) => setState((now) => ({ ...now, ...changes })),
    [],
  )
  const reset = useCallback(() => setState(initialState), [])
  const value = useMemo(() => ({ state, update, reset }), [state, update, reset])
  return <PrototypeContext value={value}>{children}</PrototypeContext>
}

export function usePrototype() {
  const value = useContext(PrototypeContext)
  if (!value) throw new Error('usePrototype needs PrototypeProvider around it')
  return value
}
