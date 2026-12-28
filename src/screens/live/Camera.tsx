import { photoUrl } from '../../components/images'
import { CameraControls, PhotoBackdrop } from '../../components/PhotoStage'
import { Screen } from '../../components/Screen'
import { useGoBack } from '../../components/useGoBack'
import { challenges } from '../../data/game'
import { shrinkPhoto } from '../../data/photos'
import { currentChallenge } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'

/** No real camera: the shutter keeps the sample photo, and the small photo opens the phone's picker. */
export function Camera() {
  const { state, update } = usePrototype()
  const goBack = useGoBack('/game')
  const at = currentChallenge(state)
  const { name, points, photo } = challenges[at]

  const keep = (proof: string) => {
    update({ game: { ...state.game, proof } })
    goBack()
  }
  // If the phone can't read the chosen file, the sample photo stands in
  const pick = (file: File) => shrinkPhoto(file).catch(() => photoUrl(photo)).then(keep)

  return (
    <Screen surface="ink" backdrop={<PhotoBackdrop photo={photo} />}>
      <CameraControls
        label={`Challenge ${at + 1} · +${points}`} title={name} recent="run"
        onShoot={() => keep(photoUrl(photo))} onPick={pick} onClose={goBack}
      />
    </Screen>
  )
}
