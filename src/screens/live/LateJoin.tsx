import { useNavigate } from 'react-router-dom'
import { CardRow } from '../../components/CardRow'
import { AnswerCard } from '../../components/DayParts'
import { QrCard } from '../../components/GameParts'
import { Heading, Screen } from '../../components/Screen'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { booking } from '../../data/booking'
import { experiences } from '../../data/experiences'
import { people } from '../../data/people'

/** Held up on the organiser's phone. The two cards are what the person scanning gets to choose. */
export function LateJoin() {
  const navigate = useNavigate()
  const close = useGoBack('/game')
  return (
    <Screen>
      <TopNav title="Late joiners" left="close" softTile onLeft={close} />
      <Heading title="Running late? Scan to get in" />
      <QrCard>{`${experiences[booking.experience].name} · ${people.alex.first}’s phone`}</QrCard>
      <CardRow>
        <AnswerCard tight icon="users" title="Join a team" sub="Put in a team at random" onClick={() => navigate('/game/assigned')} />
        <AnswerCard tight icon="trend" title="Just watch" sub="Scores and teams, view only" onClick={() => navigate('/game/watch')} />
      </CardRow>
    </Screen>
  )
}
