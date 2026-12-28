import { useLocation, useNavigate } from 'react-router-dom'
import { usePrototype } from './PrototypeProvider'

/** Moves through the sign-in screens and remembers where to return to afterwards. */
export function useSignIn() {
  const { state: saved, update } = usePrototype()
  const navigate = useNavigate()
  const { state } = useLocation()
  const next: string = state?.next ?? '/explore'
  return {
    go: (path: string) => navigate(path, { state: { next } }),
    finish: () => {
      update({
        signedIn: true,
        ...(saved.role === 'guest' && { guest: { ...saved.guest, updates: 'account' as const } }),
      })
      navigate(next, { replace: true })
    },
    signIn: () => update({ signedIn: true }),
  }
}
