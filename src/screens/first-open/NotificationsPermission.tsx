import { ActionBar } from '../../components/ActionBar'
import { Button } from '../../components/Button'
import { NotificationCard } from '../../components/NotificationCard'
import { Heading, Screen } from '../../components/Screen'
import { useSignIn } from '../../state/useSignIn'
import './FirstOpen.css'

/** Never asks for the real permission: this is only a prototype. */
export function NotificationsPermission() {
  const { finish } = useSignIn()
  return (
    <Screen
      footer={
        <ActionBar>
          <Button icon="bell" onClick={finish}>Turn on notifications</Button>
          <Button variant="ghost" onClick={finish}>Not now</Button>
        </ActionBar>
      }
    >
      <div className="notification-stack">
        <NotificationCard
          width={310} title="Mia paid her share" text="9 of 11 paid · £1,080 of £1,320" time="now"
        />
        <NotificationCard
          width={336} title="1 week to go" text="Budget vs Luxury, Sat 13 Mar at 12:00" time="2h"
        />
        <NotificationCard
          width={361} title="It’s started!" text="Teams are in. Open the app to see yours." time="Sat"
        />
      </div>
      <Heading
        title="Know the moment your group pays"
        text="Only what matters: payments, the countdown and the start. Never marketing spam."
      />
    </Screen>
  )
}
