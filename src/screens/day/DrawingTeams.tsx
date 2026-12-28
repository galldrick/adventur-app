import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { TeamShuffle } from '../../components/DayParts'
import { Heading, Screen } from '../../components/Screen'
import { people } from '../../data/people'
import './Day.css'

const DRAW_TIME = 3600

/** Builds a little tension, then moves on by itself. */
export function DrawingTeams() {
  const navigate = useNavigate()
  useEffect(() => {
    const timer = setTimeout(() => navigate('/day/teams', { replace: true }), DRAW_TIME)
    return () => clearTimeout(timer)
  }, [navigate])
  return (
    <Screen surface="ink">
      <div className="drawing-title">
        <Heading centre title="Drawing teams…" text={`Totally random. Not even ${people.alex.first} can pick.`} />
      </div>
      <TeamShuffle />
    </Screen>
  )
}
