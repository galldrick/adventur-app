import { ChallengeTile, TileGrid } from '../../components/GameParts'
import { photoUrl } from '../../components/images'
import { ProgressBar } from '../../components/ProgressBar'
import { Screen } from '../../components/Screen'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { challengeCount, challenges, teams } from '../../data/game'
import { currentChallenge } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'

/** Six of the eight are drawn. TODO(decision): locking the later ones is an idea, not confirmed. */
export function Challenges() {
  const { state } = usePrototype()
  const goBack = useGoBack('/game')
  const at = currentChallenge(state)
  return (
    <Screen surface="ink" snug>
      <TopNav onDark title={`${teams.one.name} · ${at} of ${challengeCount} done`} onLeft={goBack} />
      <ProgressBar value={at} max={challengeCount} height={8} track="deep" label="Challenges done" />
      <TileGrid>
        {challenges.map(({ id, name, short, points, photo }, i) => {
          const sent = id === 'lunch' ? state.game.lunchPhoto : undefined
          return (
            <ChallengeTile
              key={id}
              name={i > at ? 'Locked' : short ?? name}
              points={points}
              photo={sent ?? photoUrl(photo)}
              state={i < at ? 'done' : i === at ? 'now' : 'locked'}
              onClick={i === at ? goBack : undefined}
            />
          )
        })}
      </TileGrid>
    </Screen>
  )
}
