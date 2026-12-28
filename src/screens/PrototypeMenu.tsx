import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { Field } from '../components/Field'
import { GroupedList } from '../components/GroupedList'
import { CheckBadge } from '../components/IconTile'
import { ListRow } from '../components/ListRow'
import { StatusBar } from '../components/StatusBar'
import { Toggle } from '../components/Toggle'
import { TopNav } from '../components/TopNav'
import { useGoBack } from '../components/useGoBack'
import { roles } from '../state/prototype'
import { usePrototype } from '../state/PrototypeProvider'
import { screens, type ScreenEntry } from './registry'
import './PrototypeMenu.css'

/** For the facilitator: hold the top of any screen, or open #/proto. */
export function PrototypeMenu() {
  const { state, update, reset } = usePrototype()
  const navigate = useNavigate()
  const close = useGoBack()
  const [search, setSearch] = useState('')

  const switches = [
    {
      title: 'Signed in', sub: 'Off shows the signed-out screens',
      on: state.signedIn, set: (signedIn: boolean) => update({ signedIn }),
    },
    {
      title: 'Surprise mode', sub: 'Jordan stays hidden until the reveal',
      on: state.surprise, set: (surprise: boolean) => update({ surprise }),
    },
    {
      title: 'Everyone has paid', sub: `${state.paid} of 11 paid`,
      on: state.paid === 11, set: (all: boolean) => update({ paid: all ? 11 : 8 }),
    },
    {
      title: 'Game day', sub: 'Unlocks Start event',
      on: state.gameDay, set: (gameDay: boolean) => update({ gameDay }),
    },
    {
      title: 'Booking already made', sub: 'Turn off before the booking task',
      on: state.bookingMade, set: (bookingMade: boolean) => update({ bookingMade }),
    },
    {
      title: 'Payment fails', sub: 'The next booking payment is declined',
      on: state.paymentFails, set: (paymentFails: boolean) => update({ paymentFails }),
    },
  ]

  const startAgain = () => {
    reset()
    navigate('/', { replace: true })
  }

  const open = (screen: ScreenEntry) => {
    if (screen.needs) update(screen.needs)
    navigate(screen.path)
  }

  const wanted = search.trim().toLowerCase()
  const found = screens.filter((s) => `${s.flow} ${s.name} ${s.section}`.toLowerCase().includes(wanted))
  const sections = [...new Set(found.map((s) => s.section))]

  return (
    <>
      <StatusBar />
      <main className="prototype-menu">
        <TopNav title="For the facilitator" left="close" onLeft={close} />
        <div className="prototype-menu__heading">
          <h1 className="type-t2">Prototype menu</h1>
          <p className="prototype-menu__note type-callout">
            Hold the top of any screen to come back here.
          </p>
        </div>

        <Button variant="dark" onClick={startAgain}>Reset for the next tester</Button>

        <GroupedList title="Who’s using it">
          {roles.map(({ id, name, about }) => (
            <ListRow
              key={id}
              title={name}
              sub={about}
              selected={state.role === id}
              trailing={state.role === id && <CheckBadge />}
              onClick={() => update({ role: id })}
            />
          ))}
        </GroupedList>

        <GroupedList title="What’s happening">
          {switches.map(({ title, sub, on, set }) => (
            <ListRow
              key={title}
              title={title}
              sub={sub}
              trailing={<Toggle on={on} onChange={set} label={title} />}
            />
          ))}
        </GroupedList>

        <Field
          label="Jump to a screen"
          placeholder="Name or flow ID, like C3"
          value={search}
          autoCapitalize="off"
          autoCorrect="off"
          onChange={(e) => setSearch(e.target.value)}
        />
        {sections.map((section) => (
          <GroupedList key={section} title={section}>
            {found.filter((s) => s.section === section).map((s) => (
              <ListRow key={s.name} title={s.name} sub={s.flow} arrow onClick={() => open(s)} />
            ))}
          </GroupedList>
        ))}
        {found.length === 0 && <p className="prototype-menu__note type-callout">No screens match.</p>}
      </main>
    </>
  )
}
