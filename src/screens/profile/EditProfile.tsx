import { useState } from 'react'
import { ActionBar } from '../../components/ActionBar'
import { Button } from '../../components/Button'
import { Field } from '../../components/Field'
import { GroupedList } from '../../components/GroupedList'
import { IconTile } from '../../components/IconTile'
import { ListRow } from '../../components/ListRow'
import { Pill } from '../../components/Pill'
import { PhotoEdit } from '../../components/ProfileParts'
import { Group, Screen } from '../../components/Screen'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { shrinkPhoto } from '../../data/photos'
import { usePrototype } from '../../state/PrototypeProvider'
import { useProfile } from '../../state/useProfile'

export function EditProfile() {
  const { update } = usePrototype()
  const saved = useProfile()
  const goBack = useGoBack('/profile')
  const [name, setName] = useState(saved.name)
  const [email, setEmail] = useState(saved.email)
  const [phone, setPhone] = useState(saved.phone)
  const [photo, setPhoto] = useState(saved.photo)
  // Figma shows the phone field as the one being filled in
  const [touched, setTouched] = useState(false)

  const save = () => {
    update({ email, profile: { name: name.trim(), phone, photo } })
    goBack()
  }
  return (
    <Screen
      footer={
        <ActionBar>
          <Button disabled={!name.trim() || !email.includes('@')} onClick={save}>Save changes</Button>
        </ActionBar>
      }
    >
      <TopNav title="Edit profile" onLeft={goBack} />
      {/* If the phone can't read the chosen file, the old photo stays */}
      <PhotoEdit photo={photo} onPick={(file) => shrinkPhoto(file).then(setPhoto, () => {})}>Change photo</PhotoEdit>
      <div onFocus={() => setTouched(true)}>
        <Group>
          <Field label="Name" value={name} autoComplete="off" onChange={(e) => setName(e.target.value)} />
          <Field label="Email" type="email" value={email} autoComplete="off" onChange={(e) => setEmail(e.target.value)} />
          <Field
            label="Phone (optional)" type="tel" value={phone} autoComplete="off" highlight={!touched}
            onChange={(e) => setPhone(e.target.value)}
          />
        </Group>
      </div>
      <GroupedList title="Signed in with">
        <ListRow
          leading={<IconTile icon="user" size={32} />} title="Apple" sub="alex@privaterelay…"
          trailing={<Pill variant="mint">Connected</Pill>}
        />
      </GroupedList>
    </Screen>
  )
}
