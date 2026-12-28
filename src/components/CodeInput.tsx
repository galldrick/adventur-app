import { useRef, useState, type Ref } from 'react'
import { cx } from './cx'
import './CodeInput.css'

type Props = {
  value: string
  onChange: (value: string) => void
  label: string
  /** `digits` for emailed codes; `invite` for letters and numbers with a dash. */
  kind: 'digits' | 'invite'
  inputRef?: Ref<HTMLInputElement>
}

const LENGTH = 6

/** Six boxes that behave as one field, so pasting and deleting work as expected. */
export function CodeInput({ value, onChange, label, kind, inputRef }: Props) {
  const [focused, setFocused] = useState(false)
  const own = useRef<HTMLInputElement>(null)
  const clean = (text: string) =>
    text.toUpperCase().replace(kind === 'digits' ? /[^0-9]/g : /[^A-Z0-9]/g, '').slice(0, LENGTH)
  const showNext = kind === 'digits' || focused

  return (
    <label className={cx('code', `code--${kind}`)}>
      {Array.from({ length: LENGTH }, (_, i) => (
        <span key={i} className={cx('code__cell', showNext && i === value.length && 'code__cell--next')}>
          {value[i]}
        </span>
      ))}
      <input
        ref={inputRef ?? own}
        className="code__input"
        aria-label={label}
        value={value}
        inputMode={kind === 'digits' ? 'numeric' : 'text'}
        autoCapitalize="characters"
        autoCorrect="off"
        autoComplete="off"
        spellCheck={false}
        onChange={(e) => onChange(clean(e.target.value))}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
    </label>
  )
}
