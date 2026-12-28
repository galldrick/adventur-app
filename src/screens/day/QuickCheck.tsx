import { useNavigate } from 'react-router-dom'
import { CardRow } from '../../components/CardRow'
import { AnswerCard, FaceGrid, RulesCard } from '../../components/DayParts'
import { BodyText, Heading, Screen } from '../../components/Screen'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { payers } from '../../data/people'
import { bookedHonour } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'

export function QuickCheck() {
  const { state } = usePrototype()
  const navigate = useNavigate()
  const goBack = useGoBack('/day/start')
  // The reveal only happens when the day is a surprise for someone
  const next = bookedHonour(state)?.surprise ? '/day/reveal' : '/day/drawing'
  return (
    <Screen>
      <TopNav title="Before we start · 1 of 2" left="close" onLeft={goBack} />
      <Heading title="Is everyone here?" />
      <FaceGrid count={payers.length} onAdd={() => navigate('/game/late-join')} />
      <BodyText>
        {payers.length} joined in the app. Someone missing? They can join late by scanning your phone.
      </BodyText>
      <CardRow>
        <AnswerCard highlight icon="check" title="Yes, all here" sub="Let’s go" onClick={() => navigate(next)} />
        {/* TODO(decision): "Wait or start anyway" isn't designed, so this goes back to wait */}
        <AnswerCard icon="clock" title="Not yet" sub="Wait or start anyway" onClick={goBack} />
      </CardRow>
      {/* TODO(decision): the rules card is unconfirmed */}
      <RulesCard
        title="Next: read the rules out loud"
        rules={[
          { icon: 'users', text: 'Two teams' },
          { icon: 'pound', text: 'Two budgets' },
          { icon: 'camera', text: 'Photo proof' },
        ]}
      />
    </Screen>
  )
}
