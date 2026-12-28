import { useNavigate } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { Button } from '../../components/Button'
import { Confetti, type ConfettiPiece } from '../../components/Confetti'
import { LeadCard, PointsWon, Polaroid } from '../../components/GameParts'
import { photoUrl } from '../../components/images'
import { Screen } from '../../components/Screen'
import { challenges, teams } from '../../data/game'
import { currentScores } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'

const pieces: ConfettiPiece[] = [
  { x: 10.9, y: 13.8, turn: -20, colour: 'yellow' }, { x: 82.7, y: 13.1, turn: 30, colour: 'white' },
  { x: 16.5, y: 43.9, turn: -45, colour: 'white' }, { x: 82, y: 42.1, turn: -15, colour: 'yellow' },
]

export function Submitted() {
  const { state } = usePrototype()
  const navigate = useNavigate()
  const lunch = challenges[2]
  return (
    <Screen
      surface="ink"
      snug
      backdrop={<Confetti pieces={pieces} />}
      footer={
        <ActionBar surface="ink">
          <Button icon="arrow" onClick={() => navigate('/game')}>Next challenge</Button>
        </ActionBar>
      }
    >
      <div>
        <Polaroid photo={state.game.lunchPhoto ?? photoUrl(lunch.photo)} caption={`${lunch.short}, £13.40`} />
        <PointsWon points={lunch.points} text={`Nice one, ${teams.one.name}`} />
      </div>
      <LeadCard scores={currentScores(state)} onClick={() => navigate('/game/scores')} />
    </Screen>
  )
}
