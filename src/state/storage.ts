import { initialState, type PrototypeState } from './prototype'

// Change the number whenever PrototypeState changes shape, so old saves are ignored
const KEY = 'adventur-prototype-4'

export function load(): PrototypeState {
  try {
    const saved = localStorage.getItem(KEY)
    return saved ? { ...initialState, ...JSON.parse(saved) } : initialState
  } catch {
    return initialState
  }
}

export function save(state: PrototypeState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Private browsing can block storage. The prototype still works until it's closed.
  }
}
