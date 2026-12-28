import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { PickGrid, UploadProgress } from '../../components/AfterParts'
import { Button } from '../../components/Button'
import type { PhotoName } from '../../components/images'
import { Heading, Screen } from '../../components/Screen'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { booking } from '../../data/booking'
import { usePrototype } from '../../state/PrototypeProvider'

const roll: PhotoName[] = ['champ', 'run', 'chips', 'flash', 'champ', 'run', 'chips', 'flash', 'champ']

/** Nothing is really uploaded: the bar fills, then the photos appear in the gallery. */
export function UploadPhotos() {
  const { state, update } = usePrototype()
  const gallery = `/gallery/${booking.id}`
  const goBack = useGoBack(gallery)
  const [picked, setPicked] = useState([0, 2, 4, 6, 8])
  /** How many have gone up so far, or null before it starts. */
  const [done, setDone] = useState<number | null>(null)

  useEffect(() => {
    if (done === null) return
    const timer = window.setTimeout(() => {
      if (done < picked.length) return setDone(done + 1)
      update({ game: { ...state.game, uploads: [...(state.game.uploads ?? []), ...picked.map((i) => roll[i])] } })
      goBack()
    }, 700)
    return () => window.clearTimeout(timer)
    // Only the count drives the upload
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done])

  if (!state.signedIn) return <Navigate to={gallery} replace />
  const uploading = done !== null
  const toggle = (i: number) => {
    if (uploading) return
    setPicked(picked.includes(i) ? picked.filter((p) => p !== i) : [...picked, i])
  }
  return (
    <Screen
      footer={
        <ActionBar>
          <Button icon="plus" disabled={picked.length === 0} aria-disabled={uploading} onClick={() => uploading || setDone(1)}>
            {picked.length === 0 ? 'Add photos' : `Add ${picked.length} ${picked.length === 1 ? 'photo' : 'photos'}`}
          </Button>
        </ActionBar>
      }
    >
      <TopNav title="Add photos" left="close" onLeft={goBack} />
      <Heading title="Add your photos" />
      <PickGrid photos={roll} picked={picked} onToggle={toggle} />
      {uploading && <UploadProgress done={done} of={picked.length} />}
    </Screen>
  )
}
