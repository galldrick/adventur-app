import { cx } from './cx'
import { IconTile } from './IconTile'
import './StepList.css'

/** Jobs ticking off one by one: done, happening now, then still to come. */
export function StepList({ steps, done }: { steps: string[]; done: number }) {
  return (
    <ol className="step-list" aria-live="polite">
      {steps.map((step, i) => (
        <li key={step} className={cx('step-list__item', 'type-headline', i >= done && 'step-list__item--waiting')}>
          {i < done
            ? <IconTile icon="check" size={24} tone="mint" shape="round" />
            : <span className={cx('spinner', i === done && 'spinner--on')} />}
          {step}
        </li>
      ))}
    </ol>
  )
}
