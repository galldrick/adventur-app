import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { Button } from '../../components/Button'
import { CodeInput } from '../../components/CodeInput'
import { Collage, CollageItem } from '../../components/Collage'
import { Logo } from '../../components/Logo'
import { Pill } from '../../components/Pill'
import { Heading, Screen } from '../../components/Screen'
import { Note, TextButton } from '../../components/Tiles'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { emailOf } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'
import { useSignIn } from '../../state/useSignIn'

const WAIT = 24

export function CheckEmail() {
  const { state } = usePrototype()
  const { go, signIn } = useSignIn()
  const goBack = useGoBack()
  const [params] = useSearchParams()
  const [code, setCode] = useState(params.get('code') ?? '')
  const [seconds, setSeconds] = useState(WAIT)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (seconds === 0) return
    const timer = window.setTimeout(() => setSeconds(seconds - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [seconds])

  // Any six digits work: nothing is really sent
  const verify = () => {
    if (code.length < 6) return input.current?.focus()
    signIn()
    go('/notifications-permission')
  }

  return (
    <Screen
      footer={
        <ActionBar>
          <Button variant="soft" onClick={() => setCode('481296')}>Open Mail</Button>
          <Button onClick={verify}>Verify</Button>
        </ActionBar>
      }
    >
      <TopNav onLeft={goBack} />
      <Collage height={140}>
        <CollageItem x={124.9} y={26.2} tilt={8}><Logo size={96} /></CollageItem>
        <CollageItem x={210} y={100}><Pill variant="mint" icon="check">Code sent</Pill></CollageItem>
      </Collage>
      <Heading title="Check your email" text={`We sent a 6-digit code to ${emailOf(state)}`} />
      <CodeInput kind="digits" label="6-digit code" value={code} onChange={setCode} inputRef={input} />
      <Note icon="clock" strong>
        {seconds > 0
          ? `Resend in 0:${String(seconds).padStart(2, '0')}`
          : <TextButton onClick={() => setSeconds(WAIT)}>Resend</TextButton>}
      </Note>
    </Screen>
  )
}
