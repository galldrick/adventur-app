import { useState } from 'react'
import { ActionBar } from '../../components/ActionBar'
import { Avatar } from '../../components/Avatar'
import { Button } from '../../components/Button'
import { Field } from '../../components/Field'
import { IconTile } from '../../components/IconTile'
import { ListRow } from '../../components/ListRow'
import { Group, Heading, Screen } from '../../components/Screen'
import { Segments } from '../../components/Segments'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { emailOf, me } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'
import { useSignIn } from '../../state/useSignIn'
import './FirstOpen.css'

export function CreateAccount() {
  const { state, update } = usePrototype()
  const { go } = useSignIn()
  const goBack = useGoBack()
  const [name, setName] = useState(me(state).name)
  const [password, setPassword] = useState('••••••••••')
  const [photo, setPhoto] = useState(false)
  // Figma shows the password field as the one being filled in
  const [touched, setTouched] = useState(false)
  const strength = Math.min(3, Math.floor(password.length / 3))
  const ready = name.trim() && emailOf(state).includes('@') && password

  return (
    <Screen
      footer={
        <ActionBar>
          <p className="fine-print type-caption">
            By continuing you agree to the Terms and Privacy Policy.
          </p>
          <Button disabled={!ready} onClick={() => go('/check-email')}>Create account</Button>
        </ActionBar>
      }
    >
      <TopNav title="Create account" onLeft={goBack} />
      <Heading title="Nearly there" text="Your group sees your name and photo on the invite." />
      <ListRow
        surface="butter"
        leading={photo
          ? <Avatar photo={me(state).photo} size={64} />
          : <IconTile icon="camera" size={64} shape="round" />}
        title="Add a photo"
        sub="Friends recognise the invite faster"
        onClick={() => setPhoto(!photo)}
      />
      <div onFocus={() => setTouched(true)}>
        <Group>
          <Field label="Full name" value={name} autoComplete="off" onChange={(e) => setName(e.target.value)} />
          <Field
            label="Email"
            type="email"
            value={emailOf(state)}
            autoComplete="off"
            onChange={(e) => update({ email: e.target.value })}
          />
          <Field
            label="Password"
            type="password"
            value={password}
            highlight={!touched}
            autoComplete="off"
            onChange={(e) => setPassword(e.target.value)}
          />
        </Group>
      </div>
      <div className="password">
        <Segments step={strength} total={4} tone="forest" />
        {strength === 3 && <span className="type-caption">Strong password</span>}
      </div>
    </Screen>
  )
}
