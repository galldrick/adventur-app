import { useNavigate } from 'react-router-dom'
import { BottomSheet } from '../../components/BottomSheet'
import { Button } from '../../components/Button'
import { CardRow } from '../../components/CardRow'
import { BodyText } from '../../components/Screen'
import { StatTile } from '../../components/StatTile'
import { useGoBack } from '../../components/useGoBack'
import { booking } from '../../data/booking'
import { stats } from '../../data/game'
import { usePrototype } from '../../state/PrototypeProvider'

/** TODO(decision): who can end the game? Organiser only for now. */
export function EndEvent() {
  const { state, update } = usePrototype()
  const navigate = useNavigate()
  const close = useGoBack('/game')
  const end = () => {
    update({ game: { ...state.game, stage: 'finished', lunchDone: true, proof: undefined } })
    navigate(`/results/${booking.id}`, { replace: true })
  }
  return (
    <BottomSheet tone="dark" label="End the game?" onClose={close}>
      <h2 className="type-t2">End the game?</h2>
      <CardRow>
        <StatTile quiet tone="butter" value={stats.challengesDone} caption="challenges done" />
        <StatTile quiet value={stats.played} caption="played" />
        <StatTile quiet value={stats.photos} caption="photos" />
      </CardRow>
      <BodyText>Scores lock and everyone sees the results. This can’t be undone.</BodyText>
      <Button icon="trophy" onClick={end}>End and show results</Button>
      <Button variant="soft" onClick={close}>Keep playing</Button>
    </BottomSheet>
  )
}
