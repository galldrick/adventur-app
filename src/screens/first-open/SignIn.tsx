import { Button } from '../../components/Button'
import { CardRow } from '../../components/CardRow'
import { Collage, CollagePhoto, Sticker } from '../../components/Collage'
import { FactTile } from '../../components/FactTile'
import { photoUrl } from '../../components/images'
import { Heading, Screen } from '../../components/Screen'
import { StatusBar } from '../../components/StatusBar'
import { TextButton } from '../../components/Tiles'
import { useSignIn } from '../../state/useSignIn'
import './FirstOpen.css'

export function SignIn() {
  const { go, finish } = useSignIn()
  const hero = (
    <div className="sign-in__hero">
      <img className="sign-in__photo" src={photoUrl('flash')} alt="" />
      <StatusBar tone="light" overlay />
      <Collage height={420}>
        <CollagePhoto photo="run" round width={120} height={150} x={259.9} y={190.9} tilt={-8} />
        <Sticker x={22} y={308.5} tilt={5}>Your group’s waiting</Sticker>
      </Collage>
    </div>
  )
  return (
    <Screen hero={hero}>
      <div className="sign-in__content">
        <Heading title="Sign in to book" text="Guests don’t need an account. Only you do." />
        <CardRow>
          <FactTile highlight icon="heart" value="Save days out" />
          <FactTile highlight icon="pound" value="Track payments" />
          <FactTile highlight icon="camera" value="Share photos" />
        </CardRow>
        <Button variant="dark" onClick={finish}>Continue with Apple</Button>
        <Button variant="soft" onClick={finish}>Continue with Google</Button>
        <div className="link-row">
          <TextButton onClick={() => go('/create-account')}>Email and password</TextButton>
          <TextButton onClick={() => go('/check-email')}>Email me a link</TextButton>
        </div>
      </div>
    </Screen>
  )
}
