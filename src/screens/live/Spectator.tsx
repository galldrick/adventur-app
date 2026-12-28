import { DarkNote, GameTop, ScoreTiles, TeamRow } from '../../components/GameParts'
import { Pill } from '../../components/Pill'
import { Screen } from '../../components/Screen'
import { booking } from '../../data/booking'
import { experiences } from '../../data/experiences'
import { teams } from '../../data/game'
import { people } from '../../data/people'
import { photosOf } from '../../data/photos'
import { currentScores } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'

/** Scores and teams, nothing to submit. */
export function Spectator() {
  const { state } = usePrototype()
  return (
    <Screen surface="ink" snug>
      <GameTop title={experiences[booking.experience].name}>
        <Pill variant="on-dark" icon="trend">Watching</Pill>
      </GameTop>
      <ScoreTiles scores={currentScores(state)} />
      <TeamRow team={1} name={teams.one.name} photos={photosOf(teams.one.members)} />
      <TeamRow team={2} name={teams.two.name} photos={photosOf(teams.two.members)} />
      <DarkNote title="Want to play instead?" text={`Scan ${people.alex.first}’s QR again and choose Join.`} />
    </Screen>
  )
}
