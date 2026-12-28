import { BottomSheet } from '../../components/BottomSheet'
import { Button, ButtonRow } from '../../components/Button'
import { HandoverFaces, SheetText } from '../../components/GameParts'
import { useGoBack } from '../../components/useGoBack'

/** Pops up on the organiser's phone. The low battery is only an example. */
export function Handover() {
  const close = useGoBack('/game')
  return (
    <BottomSheet tone="dark" label="Handover request" onClose={close}>
      <HandoverFaces from="run" to="chips" />
      <SheetText
        title="Ben wants to run Team 1’s phone"
        text="Priya’s battery is low. If you approve, Ben’s phone shows the challenges and submits for Team 1."
      />
      <ButtonRow>
        <Button variant="soft" onClick={close}>Not now</Button>
        <Button icon="check" onClick={close}>Approve</Button>
      </ButtonRow>
    </BottomSheet>
  )
}
