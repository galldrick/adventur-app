import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { PhotoViewer } from '../../components/AfterParts'
import { Screen } from '../../components/Screen'
import { useGoBack } from '../../components/useGoBack'
import { booking } from '../../data/booking'
import { galleryPhotos } from '../../data/gallery'
import { usePrototype } from '../../state/PrototypeProvider'

export function ViewPhoto() {
  const { state, update } = usePrototype()
  const navigate = useNavigate()
  const gallery = `/gallery/${booking.id}`
  const close = useGoBack(gallery)
  const photos = galleryPhotos(state)
  const number = Number(useParams().photo)
  const shown = photos.find((p) => p.number === number)
  if (!state.signedIn || !shown) return <Navigate to={gallery} replace />

  const liked = state.game.liked ?? []
  const isLiked = liked.includes(number)
  const move = (by: number) => {
    const next = number + by
    if (next >= 1 && next <= photos.length) navigate(`${gallery}/${next}`, { replace: true })
  }
  return (
    <Screen surface="ink">
      <PhotoViewer
        photo={shown.photo} place={`${number} of ${photos.length}`} face={shown.face}
        by={`${shown.by} · Team ${shown.team}`}
        about={shown.challenge && `${shown.challenge.name} · +${shown.challenge.points}`}
        liked={isLiked}
        onLike={() => update({
          game: { ...state.game, liked: isLiked ? liked.filter((n) => n !== number) : [...liked, number] },
        })}
        onClose={close}
        // TODO(decision): sharing a single photo isn't designed
        onShare={() => {}}
        onMove={move}
      />
    </Screen>
  )
}
