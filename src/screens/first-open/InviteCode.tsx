import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { Button } from '../../components/Button'
import { CardRow } from '../../components/CardRow'
import { CodeInput } from '../../components/CodeInput'
import { Icon } from '../../components/Icon'
import { Heading, Screen } from '../../components/Screen'
import { ActionTile } from '../../components/Tiles'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { booking } from '../../data/booking'
import { usePrototype } from '../../state/PrototypeProvider'
import './FirstOpen.css'

export function InviteCode() {
  const { update } = usePrototype()
  const navigate = useNavigate()
  const goBack = useGoBack()
  const [params] = useSearchParams()
  const [code, setCode] = useState(params.get('code') ?? '')
  const fill = () => setCode(booking.invitePath)

  const find = () => {
    // Whoever types an invite code is a guest. Any six characters find the same booking.
    update({ role: 'guest', guest: { paid: false, updates: 'none' } })
    navigate(`/join/${booking.invitePath}`)
  }

  return (
    <Screen
      footer={
        <ActionBar>
          <Button icon="arrow" disabled={code.length < 6} onClick={find}>Find my booking</Button>
        </ActionBar>
      }
    >
      <TopNav onLeft={goBack} />
      <Heading title="Got an invite?" text="Type the code from your invite, or open the link." />
      <div className="invite-code">
        <Icon name="ticket" size={24} />
        <CodeInput kind="invite" label="Invite code" value={code} onChange={setCode} />
        <span className="invite-code__hint type-caption">6 letters and numbers</span>
      </div>
      <CardRow>
        <ActionTile icon="grid" title="Paste code" sub="From your clipboard" onClick={fill} />
        <ActionTile icon="camera" title="Scan a QR" sub="On the organiser’s phone" onClick={fill} />
      </CardRow>
    </Screen>
  )
}
