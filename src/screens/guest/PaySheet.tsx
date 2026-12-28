import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BottomSheet } from '../../components/BottomSheet'
import { CardChoice, DoubleClickToPay, PayTotal } from '../../components/PaySheetParts'
import { useGoBack } from '../../components/useGoBack'
import { booking } from '../../data/booking'
import { experiences, tiers } from '../../data/experiences'
import { pounds } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'

/** Long enough that the second tap of a double tap can't land on the next screen. */
const PAY_TIME = 700

/** Nothing is charged. The same sheet serves the web page and the app. */
export function PaySheet({ web }: { web?: boolean }) {
  const { update } = usePrototype()
  const navigate = useNavigate()
  const page = `${web ? '/j' : '/join'}/${booking.invitePath}`
  const close = useGoBack(page)
  const [paying, setPaying] = useState(false)

  useEffect(() => {
    if (!paying) return
    const timer = window.setTimeout(() => {
      // Whoever pays from an invite is a guest
      update({ role: 'guest', guest: { paid: true, updates: 'none' } })
      navigate(`${page}/${web ? 'paid' : 'done'}`, { replace: true })
    }, PAY_TIME)
    return () => window.clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paying])

  return (
    <BottomSheet title="Pay" floating closeButton onClose={() => !paying && close()}>
      <CardChoice title="Visa •••• 4821" sub="Default card" />
      <PayTotal
        item={`${experiences[booking.experience].name} · your share`}
        total={`${pounds(tiers.premium.price)}.00`}
      />
      <DoubleClickToPay paying={paying} onPay={() => setPaying(true)} />
    </BottomSheet>
  )
}
