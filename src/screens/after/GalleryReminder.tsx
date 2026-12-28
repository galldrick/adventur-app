import { useNavigate } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { DaysBadge } from '../../components/AfterParts'
import { Button } from '../../components/Button'
import { Collage, CollageItem, CollagePhoto } from '../../components/Collage'
import { Heading, Screen } from '../../components/Screen'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { booking } from '../../data/booking'
import { experiences } from '../../data/experiences'
import { stats } from '../../data/game'

/** TODO(decision): when this reminder goes out (7 days before?) isn't confirmed. */
export function GalleryReminder() {
  const navigate = useNavigate()
  const goBack = useGoBack('/bookings?tab=past')
  const openGallery = () => navigate(`/gallery/${booking.id}`)
  return (
    <Screen
      footer={
        <ActionBar>
          {/* TODO(decision): what happens after downloading isn't designed. Nothing is saved; it opens the gallery */}
          <Button icon="arrow" onClick={openGallery}>Download all {stats.photos}</Button>
          <Button variant="soft" onClick={openGallery}>Open gallery</Button>
        </ActionBar>
      }
    >
      <TopNav left="close" onLeft={goBack} />
      <Collage height={240}>
        <CollagePhoto photo="run" width={120} height={150} x={29} y={37.6} tilt={8} />
        <CollagePhoto photo="chips" width={120} height={150} x={136.3} y={4.5} tilt={-5} />
        <CollagePhoto photo="champ" width={120} height={150} x={207.4} y={42} tilt={2} />
        <CollageItem x={230} y={170}><DaysBadge>7 days</DaysBadge></CollageItem>
      </Collage>
      <Heading
        title="Save your photos before they go"
        text={`${experiences[booking.experience].name} photos are deleted on ${stats.photosKeptUntil}. Download the ones you want to keep.`}
      />
    </Screen>
  )
}
