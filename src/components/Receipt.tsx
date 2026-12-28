import { cx } from './cx'
import './Receipt.css'

export type ReceiptLine = { label: string; value: string; tone?: 'saving' | 'total' }

/** What's being paid, line by line. */
export function Receipt({ lines }: { lines: ReceiptLine[] }) {
  return (
    <dl className="receipt">
      {lines.map(({ label, value, tone }) => (
        <div key={label} className={cx('receipt__line', tone && `receipt__line--${tone}`)}>
          <dt className={tone === 'total' ? 'type-headline' : 'type-callout'}>{label}</dt>
          <dd className={tone === 'total' ? 'type-t3' : 'type-callout'}>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
