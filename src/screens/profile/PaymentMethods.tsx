import { ActionBar } from '../../components/ActionBar'
import { Button } from '../../components/Button'
import { GroupedList } from '../../components/GroupedList'
import { CheckBadge } from '../../components/IconTile'
import { ListRow } from '../../components/ListRow'
import { Pill } from '../../components/Pill'
import { CardStack } from '../../components/ProfileParts'
import { Screen } from '../../components/Screen'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { useProfile } from '../../state/useProfile'

/** Made-up cards. Nothing here can be charged. */
export function PaymentMethods() {
  const { name } = useProfile()
  const goBack = useGoBack('/profile')
  return (
    <Screen
      footer={
        <ActionBar>
          {/* TODO(decision): adding a card isn't designed */}
          <Button variant="soft" icon="plus" onClick={() => {}}>Add a card</Button>
        </ActionBar>
      }
    >
      <TopNav title="Payment methods" onLeft={goBack} />
      <CardStack
        front={{ label: 'Visa · Default', number: '•••• 4821', name }}
        back={{ label: 'Mastercard', number: '•••• 0619', name }}
      />
      <GroupedList title="Saved">
        <ListRow title="Visa •••• 4821" sub="Default · expires 08/29" trailing={<CheckBadge />} />
        {/* TODO(decision): the screen behind this arrow isn't designed */}
        <ListRow title="Mastercard •••• 0619" sub="Expires 02/28" arrow="small" onClick={() => {}} />
        <ListRow title="Apple Pay" sub="Set up on this iPhone" trailing={<Pill variant="mint">Ready</Pill>} />
      </GroupedList>
    </Screen>
  )
}
