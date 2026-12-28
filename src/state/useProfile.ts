import { photoUrl } from '../components/images'
import { emailOf, me } from './derived'
import { usePrototype } from './PrototypeProvider'

/** Your details, with anything changed on Edit profile. */
export function useProfile() {
  const { state } = usePrototype()
  const you = me(state)
  return {
    name: state.profile?.name ?? you.name,
    email: emailOf(state),
    phone: state.profile?.phone ?? '07700 900123',
    photo: state.profile?.photo ?? photoUrl(you.photo),
  }
}
