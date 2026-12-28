import { useNavigate } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { Button } from '../../components/Button'
import { AssignedPanel, TeamSummary } from '../../components/GameParts'
import { Heading, Screen } from '../../components/Screen'
import { teams } from '../../data/game'
import { people } from '../../data/people'
import { photosOf } from '../../data/photos'
import { currentScores } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'

/** What a late joiner sees after scanning. */
export function Assigned() {
  const { state } = usePrototype()
  const navigate = useNavigate()
  const { name, nickname, members } = teams.two
  return (
    <Screen
      footer={
        <ActionBar>
          <Button icon="trend" onClick={() => navigate('/game/scores')}>See the scores</Button>
        </ActionBar>
      }
    >
      <AssignedPanel>{`You’re in ${name}`}</AssignedPanel>
      <Heading
        title={`Welcome, ${people.sam.first}!`}
        text="You’ve been put in a team at random. Find them and jump in."
      />
      <TeamSummary
        photos={photosOf(members.slice(0, 4))} more={members.length - 4}
        name={nickname} sub={`${currentScores(state).two} points so far`}
      />
    </Screen>
  )
}
