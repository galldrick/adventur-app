import { useNavigate } from 'react-router-dom'
import type { ExperienceId } from '../data/experiences'
import { usePrototype } from './PrototypeProvider'

/** Hearts work everywhere the same way. Signed out, they lead to the page about signing in. */
export function useSaved() {
  const { state, update } = usePrototype()
  const navigate = useNavigate()
  const isSaved = (id: ExperienceId) => state.signedIn && state.saved.includes(id)
  const toggle = (id: ExperienceId) => {
    if (!state.signedIn) return navigate('/saved')
    update({ saved: isSaved(id) ? state.saved.filter((s) => s !== id) : [...state.saved, id] })
  }
  return { isSaved, toggle }
}
