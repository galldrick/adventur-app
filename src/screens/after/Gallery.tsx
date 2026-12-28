import { useNavigate, useSearchParams } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { BlurredPhotos, GalleryHeading, Masonry, UnlockCard } from '../../components/AfterParts'
import { Button } from '../../components/Button'
import { Chip, ChipRow } from '../../components/Chip'
import { Screen } from '../../components/Screen'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { booking } from '../../data/booking'
import { filterPhotos, galleryPhotos, type GalleryFilter } from '../../data/gallery'
import { stats } from '../../data/game'
import { usePrototype } from '../../state/PrototypeProvider'

const here = `/gallery/${booking.id}`

export function Gallery() {
  return usePrototype().state.signedIn ? <Photos /> : <Locked />
}

const filters: { id: GalleryFilter; name: string }[] = [
  { id: 'all', name: 'All' }, { id: 'team-1', name: 'Team 1' },
  { id: 'team-2', name: 'Team 2' }, { id: 'challenges', name: 'Challenges' },
]

function Photos() {
  const { state } = usePrototype()
  const navigate = useNavigate()
  const goBack = useGoBack(`/results/${booking.id}`)
  // Kept in the address, so closing a photo comes back to the same filter
  const [params, setParams] = useSearchParams()
  const filter = filters.find((f) => f.id === params.get('show'))?.id ?? 'all'
  const photos = galleryPhotos(state)
  return (
    <Screen
      snug
      footer={
        <ActionBar>
          <Button icon="camera" onClick={() => navigate(`${here}/upload`)}>Add your photos</Button>
        </ActionBar>
      }
    >
      <TopNav
        title="Gallery" onLeft={goBack}
        // TODO(decision): sharing a private gallery isn't designed
        right={{ icon: 'share', label: 'Share', onClick: () => {} }}
      />
      <GalleryHeading
        count={photos.length} sub={`Kept until ${stats.photosKeptUntil}`} faces={['champ', 'run', 'chips']} more={6}
      />
      <ChipRow>
        {filters.map(({ id, name }) => (
          <Chip key={id} small active={id === filter} onClick={() => setParams(id === 'all' ? {} : { show: id }, { replace: true })}>
            {name}
          </Chip>
        ))}
      </ChipRow>
      <Masonry
        photos={filterPhotos(photos, filter).map(({ number, photo, challenge }) => ({
          number, photo, label: challenge && `${challenge.name} · +${challenge.points}`,
        }))}
        onOpen={(number) => navigate(`${here}/${number}`)}
      />
    </Screen>
  )
}

function Locked() {
  const navigate = useNavigate()
  const goBack = useGoBack(`/results/${booking.id}`)
  const go = (path: string) => navigate(path, { state: { next: here } })
  return (
    <Screen
      footer={
        <ActionBar>
          <Button onClick={() => go('/create-account')}>Create account</Button>
          <Button variant="soft" onClick={() => go('/sign-in')}>Sign in</Button>
        </ActionBar>
      }
    >
      <TopNav title="Gallery" onLeft={goBack} />
      <BlurredPhotos rows={[['champ', 'run', 'chips'], ['flash', 'champ', 'run']]} />
      <UnlockCard
        title={`${stats.photos} photos from your day`}
        text="Make a free account to see them. Only people on this booking can."
      />
    </Screen>
  )
}
