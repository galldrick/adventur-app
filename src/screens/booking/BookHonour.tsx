import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/Button'
import { CardRow } from '../../components/CardRow'
import { HonourName, SurpriseCard } from '../../components/HonourCards'
import { OptionCard } from '../../components/OptionCard'
import { Heading } from '../../components/Screen'
import { pounds } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'
import { useDraft } from '../../state/useDraft'
import { BookStep } from './BookStep'

export function BookHonour() {
  const { state, update } = usePrototype()
  const { draft, honour, share, payers, total, summary, change } = useDraft()
  const navigate = useNavigate()
  const someone = draft.guestOfHonour
  return (
    <BookStep
      step={2}
      anchor={summary}
      summary={{ label: `${payers} pay × ${pounds(share)}`, value: pounds(total) }}
      buttons={
        <Button disabled={someone && !honour} onClick={() => navigate('/book/3')}>
          Continue · 2 steps left
        </Button>
      }
    >
      <Heading title="Is this day for someone?" />
      <CardRow>
        <OptionCard
          icon="gift" title="Yes, someone special" sub="They go free, the group splits it"
          selected={someone} onSelect={() => change({ guestOfHonour: true })}
        />
        <OptionCard
          icon="users" title="No guest of honour" sub="Everyone pays the same"
          selected={!someone} onSelect={() => change({ guestOfHonour: false })}
        />
      </CardRow>
      {someone && (
        <>
          <HonourName name={draft.honourName} onChange={(honourName) => change({ honourName })} />
          <SurpriseCard
            title="Keep it a surprise"
            sub={`${honour || 'They'} ${honour ? 'gets' : 'get'} no invite`}
            on={state.surprise}
            onChange={(surprise) => update({ surprise })}
            facts={[
              { icon: 'close', text: `No invite to ${honour || 'them'}` },
              { icon: 'users', text: 'Added by you, not by link' },
              { icon: 'zap', text: 'Revealed on the day' },
            ]}
          />
        </>
      )}
    </BookStep>
  )
}
