import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { AnchorCard } from '../../components/AnchorCard'
import { Screen } from '../../components/Screen'
import { Segments } from '../../components/Segments'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { useDraft } from '../../state/useDraft'
import './Booking.css'

/** What all four steps share: the step bar, the day being booked and the buttons. */
export function BookStep({ step, time, anchor, summary, buttons, children }: {
  step: 1 | 2 | 3 | 4
  time?: string
  /** The line on the card at the top. The last step has a ticket instead. */
  anchor?: string
  summary?: { label: string; value: string }
  buttons: ReactNode
  children: ReactNode
}) {
  const { day } = useDraft()
  const navigate = useNavigate()
  const goBack = useGoBack()
  const experience = `/experience/${day.id}`
  return (
    <Screen footer={<ActionBar summary={summary}>{buttons}</ActionBar>}>
      <TopNav
        title={`Step ${step} of 4${time ? ` · ${time}` : ''}`}
        onLeft={goBack}
        right={{ icon: 'close', label: 'Close', onClick: () => navigate(experience) }}
      />
      <Segments step={step} total={4} />
      {anchor && (
        <AnchorCard
          photo={day.photo} title={day.name} sub={anchor}
          onAction={() => navigate(step === 1 ? experience : '/book/1')}
        />
      )}
      {children}
    </Screen>
  )
}
