import { useNavigate } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { PhotoStrip, ResultHero } from '../../components/AfterParts'
import { Button } from '../../components/Button'
import { CardRow } from '../../components/CardRow'
import { Screen } from '../../components/Screen'
import { StatTile } from '../../components/StatTile'
import { booking } from '../../data/booking'
import { scores, stats, teams } from '../../data/game'

/** Always the final scores from Figma, whatever happened in the game. */
export function FinalResults() {
  const navigate = useNavigate()
  const { one, two } = scores.final
  return (
    <Screen
      snug
      hero={
        <ResultHero
          photo="champ" sticker="Winners!" title={`${teams.one.name} wins`}
          sub={`${teams.one.nickname}, by ${one - two} points`} scores={scores.final}
        />
      }
      footer={
        <ActionBar>
          <Button icon="share" onClick={() => navigate(`/results/${booking.id}/share`)}>Share results</Button>
        </ActionBar>
      }
    >
      <CardRow>
        <StatTile value={stats.challengesDone} caption="challenges done" />
        <StatTile value={stats.budgetSpent} caption="budget team spent" tone="butter" />
        <StatTile value={stats.luxurySpent} caption="luxury team spent" />
      </CardRow>
      <PhotoStrip
        photos={['run', 'chips', 'flash']} more={stats.photos - 3}
        onOpen={() => navigate(`/gallery/${booking.id}`)}
      />
    </Screen>
  )
}
