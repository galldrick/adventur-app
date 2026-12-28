import type { InputHTMLAttributes } from 'react'
import { cx } from './cx'
import './Field.css'

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  /** Shows the focused look without being focused. */
  highlight?: boolean
}

export function Field({ label, highlight, ...input }: Props) {
  return (
    <label className={cx('field', highlight && 'field--highlight')}>
      <span className="field__label">{label}</span>
      <input className="field__input" {...input} />
    </label>
  )
}
