import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { Button } from '../../components/Button'
import { IconTile } from '../../components/IconTile'
import type { PhotoName } from '../../components/images'
import { ListRow } from '../../components/ListRow'
import { PersonCard, PersonForm } from '../../components/PersonCards'
import { ProgressBar } from '../../components/ProgressBar'
import { Group, Heading, Screen } from '../../components/Screen'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { booking } from '../../data/booking'
import { payers, people } from '../../data/people'
import './Organiser.css'

type Added = { name: string; email: string; photo: PhotoName }

const PLACES = 11
/** Figma says 4 are added but lists 2 of them. */
const NOT_LISTED = 2
const friends: Added[] = payers.slice(1).map((id) => ({
  name: people[id].name, email: people[id].email ?? `${id}@example.com`, photo: people[id].photo,
}))

export function AddGroup() {
  const navigate = useNavigate()
  const goBack = useGoBack(`/booking/${booking.id}`)
  const [params] = useSearchParams()
  const [added, setAdded] = useState(friends.slice(0, 2))
  // Starts empty for testers; the prototype menu opens it half typed, as drawn
  const [name, setName] = useState(params.get('name') ?? '')
  const [email, setEmail] = useState(params.get('email') ?? '')
  const count = added.length + NOT_LISTED
  const full = count >= PLACES

  const add = () => {
    if (!name.trim() || !/.@./.test(email)) return
    setAdded([...added, { name: name.trim(), email, photo: friends[added.length % friends.length].photo }])
    setName('')
    setEmail('')
  }

  // TODO(decision): choosing from contacts isn't designed, so this fills every place left
  const addContacts = () => {
    const others = friends.filter((f) => !added.some((a) => a.name === f.name))
    setAdded([...added, ...others].slice(0, PLACES - NOT_LISTED))
  }

  return (
    <Screen
      footer={<ActionBar><Button onClick={() => navigate(`/booking/${booking.id}`)}>Save and send invites</Button></ActionBar>}
    >
      <TopNav title="Add your group" onLeft={goBack} />
      <Heading
        title="Who’s coming?"
        text="You paid in full, so add names and emails. We’ll send each person their invite and updates."
      />
      <div className="added">
        <div className="added__top">
          <span className="type-headline">{count} of {PLACES} added</span>
          <span className="quiet-label type-label">{PLACES - count} to go</span>
        </div>
        <ProgressBar value={count} max={PLACES} height={8} label="People added" />
      </div>
      <ListRow
        surface="butter"
        leading={<IconTile icon="users" />}
        title="Add from contacts"
        sub="Fastest way to fill the list"
        arrow
        onClick={full ? undefined : addContacts}
      />
      <Group>
        {added.map((person) => <PersonCard key={person.name + person.email} {...person} />)}
        {!full && <PersonForm name={name} email={email} onName={setName} onEmail={setEmail} onAdd={add} />}
      </Group>
    </Screen>
  )
}
