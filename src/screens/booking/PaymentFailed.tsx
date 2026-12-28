import { useNavigate } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { BankCard } from '../../components/BankCard'
import { Button } from '../../components/Button'
import { Heading, Screen } from '../../components/Screen'
import { SuccessNote } from '../../components/Success'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { people } from '../../data/people'

/** TODO(decision): whether the date is held while they try again is undecided, so nothing says so. */
export function PaymentFailed() {
  const navigate = useNavigate()
  const backToPay = useGoBack('/book/4')
  return (
    <Screen
      footer={
        <ActionBar>
          <Button onClick={() => navigate('/book/processing', { replace: true })}>Try again</Button>
          <Button variant="soft" onClick={backToPay}>Use another method</Button>
        </ActionBar>
      }
    >
      <TopNav left="close" onLeft={backToPay} />
      <BankCard number="VISA •• 4821" name={people.alex.name} />
      <Heading
        title="That didn’t go through"
        text="Your bank declined the payment. Try again or use another way to pay."
      />
      <SuccessNote strong>You haven’t been charged</SuccessNote>
    </Screen>
  )
}
