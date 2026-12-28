import { useNavigate } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { Button } from '../../components/Button'
import { ChallengeCard, GameTop, ScoreTiles, UpNext } from '../../components/GameParts'
import { photoUrl } from '../../components/images'
import { Pill } from '../../components/Pill'
import { Screen } from '../../components/Screen'
import { challengeCount, challenges, teams } from '../../data/game'
import { currentChallenge, currentScores } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'

/** Team 1's phone. */
export function LiveGame() {
  const { state, update } = usePrototype()
  const navigate = useNavigate()
  const { game } = state
  const at = currentChallenge(state)
  const challenge = challenges[at]
  const openCamera = () => navigate('/game/camera')

  const submit = () => {
    if (!game.proof) return openCamera()
    // TODO(decision): does anyone check the photo first? For now the points count straight away
    if (!game.lunchDone) {
      update({ game: { ...game, lunchDone: true, lunchPhoto: game.proof, proof: undefined } })
      return navigate('/game/submitted')
    }
    // Only one win is designed, so the prototype skips from here to the end of the day
    navigate(state.role === 'organiser' ? '/game/end' : '/game/scores')
  }

  return (
    <Screen
      surface="ink"
      snug
      footer={
        <ActionBar surface="ink">
          <Button icon="check" onClick={submit}>Submit for {teams.one.name}</Button>
          <Button variant="on-dark" icon="grid" onClick={() => navigate('/game/challenges')}>All challenges</Button>
        </ActionBar>
      }
    >
      <GameTop tile title={teams.one.name}>
        <Pill variant="on-dark">{`Challenge ${at + 1} of ${challengeCount}`}</Pill>
      </GameTop>
      <ScoreTiles scores={currentScores(state)} onClick={() => navigate('/game/scores')} />
      {/* TODO(decision): tracking the budget left is an idea, not confirmed. Hidden after lunch, when £20 would be wrong */}
      <ChallengeCard
        photo={photoUrl(challenge.photo)}
        points={challenge.points}
        budget={game.lunchDone ? undefined : `£${teams.one.budget} budget left`}
        title={challenge.name}
        text={challenge.proof}
        proof={game.proof}
        onAddPhoto={openCamera}
      />
      <UpNext done={at} shown={5} />
    </Screen>
  )
}
