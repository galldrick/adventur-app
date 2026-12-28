import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/Button'
import type { PhotoName } from '../../components/images'
import { FullChoice, SplitChoice } from '../../components/PayChoices'
import { Section } from '../../components/Screen'
import { Timeline } from '../../components/Timeline'
import { TextButton } from '../../components/Tiles'
import { DEADLINE_DAYS, daysBefore, describeDate } from '../../data/dates'
import { pounds } from '../../state/derived'
import { useDraft } from '../../state/useDraft'
import { BookStep } from './BookStep'

/** The friends' circles, in the order drawn. */
const circles: PhotoName[] = ['champ', 'run', 'chips', 'flash', 'champ', 'run', 'chips', 'flash', 'run', 'chips']

export function BookPay() {
  const { draft, date, honour, share, friends, total, today, summary, change } = useDraft()
  const navigate = useNavigate()
  const split = draft.pay === 'split'
  // TODO(decision): the "X days before" rule is open, so these dates are placeholders
  const deadline = describeDate(daysBefore(draft.date, DEADLINE_DAYS)).short
  const friendsPay = `${friends} ${friends === 1 ? 'friend pays' : 'friends pay'} from your link.`

  return (
    <BookStep
      step={3}
      anchor={summary}
      summary={{ label: 'You pay today', value: pounds(today) }}
      buttons={<Button onClick={() => navigate('/book/4')}>Continue · last step</Button>}
    >
      <SplitChoice
        amount={pounds(share)}
        photos={Array.from({ length: friends }, (_, i) => circles[i % circles.length])}
        honour={Boolean(honour)}
        note={['You pay yours today.', honour && `${honour} goes free.`, friendsPay].filter(Boolean).join(' ')}
        selected={split}
        onSelect={() => change({ pay: 'split' })}
      />
      <FullChoice
        sub={`${pounds(total)} today, nobody else pays`}
        selected={!split}
        onSelect={() => change({ pay: 'full' })}
      />
      <Section title="What happens next">
        <Timeline
          items={[
            { icon: 'check', title: 'Today', sub: `You pay ${pounds(today)} and share your link`, done: true },
            ...(split ? [
              { icon: 'bell', title: `Until ${deadline}`, sub: 'Friends pay their own share. We remind them.' } as const,
              { icon: 'pound', title: deadline, sub: 'Anything unpaid is charged to you' } as const,
            ] : []),
            { icon: 'star', title: date.short, sub: 'Your day out' },
          ]}
        />
      </Section>
      {/* TODO(decision): Figma has the promo sheet but doesn't show what opens it */}
      <div><TextButton onClick={() => navigate('/book/3/promo')}>Promo or gift code</TextButton></div>
    </BookStep>
  )
}
