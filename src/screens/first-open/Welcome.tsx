import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/Button'
import { Collage, CollagePhoto, Sticker } from '../../components/Collage'
import { photoUrl } from '../../components/images'
import { Logo } from '../../components/Logo'
import { StatusBar } from '../../components/StatusBar'
import { TextButton } from '../../components/Tiles'
import './FirstOpen.css'

export function Welcome() {
  const navigate = useNavigate()
  return (
    <main className="welcome">
      <img className="welcome__photo" src={photoUrl('flash')} alt="" />
      <StatusBar tone="light" overlay />
      <div className="welcome__decoration">
        <Collage height={0}>
          <CollagePhoto photo="champ" round width={140} height={176} x={208.7} y={157.9} tilt={7} />
          <Sticker x={41.5} y={321.4} tilt={-6}>12 friends, 1 day</Sticker>
        </Collage>
      </div>
      <div className="welcome__brand type-t3"><Logo /> adventur</div>
      <div className="welcome__panel glass">
        <h1 className="type-t2">Group days out, sorted</h1>
        <p className="welcome__text type-callout">
          Pick a challenge day. Everyone pays their own share. The app runs it on the day.
        </p>
        <Button icon="compass" onClick={() => navigate('/explore')}>Book a day</Button>
        <Button variant="white" icon="ticket" onClick={() => navigate('/invite')}>I’ve got an invite</Button>
        <p className="welcome__sign-in">
          Already have an account? <TextButton onClick={() => navigate('/sign-in')}>Sign in</TextButton>
        </p>
      </div>
    </main>
  )
}
