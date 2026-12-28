import { ShareCard } from '../../components/AfterParts'
import { BottomSheet } from '../../components/BottomSheet'
import { ShareApps } from '../../components/ShareParts'
import { useGoBack } from '../../components/useGoBack'
import { booking } from '../../data/booking'
import { experiences } from '../../data/experiences'
import { scores, stats, teams } from '../../data/game'

export function ShareResults() {
  const close = useGoBack(`/results/${booking.id}`)
  return (
    <BottomSheet
      tone="dark" tight label="Share results" onClose={close}
      stage={
        <ShareCard
          photo="champ" sticker={`${teams.one.name} wins!`} scores={scores.final}
          about={`${experiences[booking.experience].name} · ${booking.dateShort}`}
          stats={[
            { value: stats.budgetSpent, caption: 'budget spent' },
            { value: stats.luxurySpent, caption: 'luxury spent' },
          ]}
        />
      }
    >
      {/* Nothing is sent or saved: choosing one just closes the sheet */}
      <ShareApps results onShare={close} />
    </BottomSheet>
  )
}
