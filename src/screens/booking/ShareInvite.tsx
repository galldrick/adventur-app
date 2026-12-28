import { useState } from 'react'
import { BottomSheet } from '../../components/BottomSheet'
import { CardRow } from '../../components/CardRow'
import { LinkPreview, ShareApps } from '../../components/ShareParts'
import { ActionTile } from '../../components/Tiles'
import { useGoBack } from '../../components/useGoBack'
import { booking } from '../../data/booking'
import { people } from '../../data/people'
import { pounds } from '../../state/derived'
import { useDraft } from '../../state/useDraft'
import './Booking.css'

export function ShareInvite() {
  const { draft, day, date, share } = useDraft()
  const [copied, setCopied] = useState(false)
  const close = useGoBack('/book/done')

  // Copies this prototype's own join page, because adventur.app isn't ours to send people to
  const copy = () => {
    const link = `${window.location.origin}${import.meta.env.BASE_URL}#/join/${booking.invitePath}`
    navigator.clipboard?.writeText(link).then(() => setCopied(true), () => {})
  }

  return (
    <BottomSheet title="Invite your group" onClose={close}>
      <LinkPreview
        photo={day.photo}
        title={`${people.alex.first} invited you to ${day.name}`}
        sub={[date.short, draft.pay === 'split' && `Your share ${pounds(share)}`, 'adventur.app'].filter(Boolean).join(' · ')}
      />
      <p className="share-hint type-caption">This is what friends see when you send the link.</p>
      {/* Nothing is sent: choosing an app just closes the sheet */}
      <ShareApps onShare={close} />
      <CardRow>
        <ActionTile
          icon={copied ? 'check' : 'share'} title={copied ? 'Link copied' : 'Copy link'}
          sub={booking.inviteLink} onClick={copy}
        />
        {/* TODO(decision): the QR screen isn't designed */}
        <ActionTile icon="grid" title="Show QR" sub="For people next to you" onClick={() => {}} />
      </CardRow>
    </BottomSheet>
  )
}
