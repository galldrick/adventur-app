import { useNavigate } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { Button } from '../../components/Button'
import { TeamBanner, TeamCard } from '../../components/DayParts'
import { Screen } from '../../components/Screen'
import { teams } from '../../data/game'
import { photosOf } from '../../data/photos'
import { bookedHonour, me } from '../../state/derived'
import { usePrototype } from '../../state/PrototypeProvider'

/** Always the same teams, so every tester sees the same game. */
export function Teams() {
  const { state } = usePrototype()
  const navigate = useNavigate()
  const you = me(state)
  const mine = teams.two.members.includes(you.id) ? teams.two : teams.one
  const honour = bookedHonour(state)
  return (
    <Screen
      snug
      footer={
        <ActionBar>
          <Button icon="zap" onClick={() => navigate('/day/how-it-works')}>Start the game</Button>
        </ActionBar>
      }
    >
      <TeamBanner photo={you.photo}>{`You’re in ${mine.name}, the ${mine.nickname}`}</TeamBanner>
      <TeamCard
        team={1} name={teams.one.name} photos={photosOf(teams.one.members)}
        about={`${teams.one.nickname} · £${teams.one.budget} to spend`}
        sub={honour ? `${teams.one.members.length} incl. ${honour.name}` : `${teams.one.members.length} people`}
      />
      <TeamCard
        team={2} name={teams.two.name} photos={photosOf(teams.two.members)}
        about={`${teams.two.nickname} · the good stuff`} sub={`${teams.two.members.length} people`}
      />
    </Screen>
  )
}
