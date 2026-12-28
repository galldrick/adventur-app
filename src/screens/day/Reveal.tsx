import { useNavigate } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { Button } from '../../components/Button'
import { Confetti, type ConfettiPiece } from '../../components/Confetti'
import { PhotoBackdrop, RevealCard } from '../../components/PhotoStage'
import { Screen } from '../../components/Screen'
import { booking } from '../../data/booking'
import { experiences } from '../../data/experiences'
import { people } from '../../data/people'
import { bookedHonour } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'

const pieces: ConfettiPiece[] = [
  { x: 11.2, y: 16.3, turn: -20, colour: 'yellow' }, { x: 82.4, y: 14.3, turn: 30, colour: 'white' },
  { x: 19.3, y: 34.3, turn: -45, colour: 'white' }, { x: 79.6, y: 30.3, turn: -15, colour: 'yellow' },
  { x: 52.6, y: 10.5, turn: -60, colour: 'yellow' }, { x: 37.1, y: 26, turn: 20, colour: 'white' },
]

/** On the organiser's phone, turned round to face the group. */
export function Reveal() {
  const { state } = usePrototype()
  const navigate = useNavigate()
  const name = bookedHonour(state)?.name ?? people.jordan.first
  return (
    <Screen
      surface="ink"
      backdrop={<><PhotoBackdrop photo="champ" dim="soft" /><Confetti large pieces={pieces} /></>}
      footer={
        <ActionBar surface="none">
          <Button icon="users" onClick={() => navigate('/day/drawing')}>Draw the teams</Button>
        </ActionBar>
      }
    >
      <RevealCard
        before="Surprise,"
        name={`${name}!`}
        text={`Today is all about you. Your friends booked ${experiences[booking.experience].name}, and you go free.`}
      />
    </Screen>
  )
}
