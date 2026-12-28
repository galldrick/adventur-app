import { GroupedList } from '../../components/GroupedList'
import type { IconName } from '../../components/Icon'
import { IconTile } from '../../components/IconTile'
import { ListRow } from '../../components/ListRow'
import { Pill } from '../../components/Pill'
import { PromiseNote } from '../../components/ProfileParts'
import { Screen } from '../../components/Screen'
import { Toggle } from '../../components/Toggle'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { usePrototype } from '../../state/PrototypeProvider'

type Alert = { id: string; icon: IconName; title: string; sub: string; off?: boolean }

/** TODO(decision): which of these can be switched off isn't confirmed. All five can for now. */
const groups: { title: string; alerts: Alert[] }[] = [
  {
    title: 'Payments',
    alerts: [
      { id: 'pays', icon: 'pound', title: 'Someone pays', sub: 'When a friend pays their share' },
      { id: 'deadline', icon: 'clock', title: 'Deadline warnings', sub: 'Before unpaid shares are charged' },
    ],
  },
  {
    title: 'Your days out',
    alerts: [
      { id: 'countdown', icon: 'calendar', title: 'Countdown', sub: 'A week, a day and an hour before' },
      { id: 'started', icon: 'zap', title: 'It’s started', sub: 'When the organiser starts' },
      { id: 'photos', icon: 'camera', title: 'New photos', sub: 'When the gallery fills up', off: true },
    ],
  },
]

export function NotificationSettings() {
  const { state, update } = usePrototype()
  const goBack = useGoBack('/profile')
  return (
    <Screen>
      <TopNav title="Notifications" onLeft={goBack} />
      <PromiseNote title="Only what matters" text="We never send marketing as a push" />
      {groups.map(({ title, alerts }) => (
        <GroupedList key={title} title={title}>
          {alerts.map(({ id, icon, title: name, sub, off }) => (
            <ListRow
              key={id} leading={<IconTile icon={icon} size={32} />} title={name} sub={sub}
              trailing={
                <Toggle
                  label={name} on={state.alerts?.[id] ?? !off}
                  onChange={(on) => update({ alerts: { ...state.alerts, [id]: on } })}
                />
              }
            />
          ))}
        </GroupedList>
      ))}
      <GroupedList title="Email">
        <ListRow
          leading={<IconTile icon="bell" size={32} />} title="Receipts and updates" sub="Always on for payments"
          trailing={<Pill variant="mint">On</Pill>}
        />
      </GroupedList>
    </Screen>
  )
}
