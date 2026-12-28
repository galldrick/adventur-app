import { useState } from 'react'
import { BottomSheet } from '../../components/BottomSheet'
import { Button } from '../../components/Button'
import { Field } from '../../components/Field'
import { Receipt } from '../../components/Receipt'
import { SuccessCard } from '../../components/Success'
import { useGoBack } from '../../components/useGoBack'
import { promo } from '../../data/booking'
import { pounds } from '../../state/derived'
import { useDraft } from '../../state/useDraft'
import './Booking.css'

export function PromoCode() {
  const { draft, beforeCode, today, change } = useDraft()
  const [code, setCode] = useState(draft.promo)
  const close = useGoBack('/book/3')
  const typed = code.trim()

  return (
    <BottomSheet title="Promo or gift code" closeButton tight onClose={close}>
      {/* Any code works: there's no design for one that doesn't */}
      <form
        className="promo-entry"
        onSubmit={(e) => {
          e.preventDefault()
          if (typed) change({ promo: typed })
        }}
      >
        <Field
          label="Code" value={code} autoCapitalize="characters" autoCorrect="off"
          autoComplete="off" spellCheck={false}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
        />
        <Button type="submit" variant="dark" disabled={!typed}>Apply</Button>
      </form>
      {draft.promo && (
        <>
          <SuccessCard title="Gift card applied" sub={`${pounds(promo.amount)} off your share`} />
          <Receipt
            lines={[
              { label: draft.pay === 'split' ? 'Your share' : 'Group total', value: pounds(beforeCode) },
              { label: 'Gift card', value: `−${pounds(promo.amount)}`, tone: 'saving' },
              { label: 'You pay today', value: pounds(today), tone: 'total' },
            ]}
          />
        </>
      )}
      <Button onClick={close}>Done</Button>
    </BottomSheet>
  )
}
