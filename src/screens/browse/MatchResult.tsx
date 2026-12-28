import { useNavigate } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { Button } from '../../components/Button'
import { Sticker } from '../../components/Collage'
import { Icon } from '../../components/Icon'
import { IconTile } from '../../components/IconTile'
import { PhotoCard } from '../../components/PhotoCard'
import { Screen } from '../../components/Screen'
import { Thumb } from '../../components/Thumb'
import { TopNav } from '../../components/TopNav'
import { useSaved } from '../../state/useSaved'
import './Browse.css'

/**
 * TODO(decision): how answers lead to a match is undecided, and Budget vs Luxury starts above £80.
 * Everyone gets Figma's fixed result, whatever they answered.
 */
const reasons = ['12 people', 'Under £80 (from £90 Standard)', 'Night out, competitive']

export function MatchResult() {
  const navigate = useNavigate()
  const { isSaved, toggle } = useSaved()
  return (
    <Screen
      footer={
        <ActionBar>
          <Button onClick={() => navigate('/experience/budget-vs-luxury')}>See Budget vs Luxury</Button>
          {/* TODO(decision): group voting isn't confirmed, so this goes nowhere yet */}
          <Button variant="soft" icon="users">Send to the group to vote</Button>
        </ActionBar>
      }
    >
      <TopNav title="Your match" left="close" onLeft={() => navigate('/explore')} />
      <div>
        <p className="match-title type-caption">Fits all three</p>
        <h1 className="match-name type-t2">Budget vs Luxury</h1>
      </div>
      <PhotoCard
        photo="champ"
        height={300}
        tag={<Sticker small x={-1.2} y={9} tilt={5}>98% match</Sticker>}
        saved={isSaved('budget-vs-luxury')}
        onSave={() => toggle('budget-vs-luxury')}
        info={
          <div className="fit-list">
            {reasons.map((reason) => (
              <span key={reason} className="fit-list__row type-label">
                <IconTile icon="check" size={20} tone="mint" shape="round" />
                {reason}
              </span>
            ))}
          </div>
        }
      />
      <button type="button" className="also-fit" onClick={() => navigate('/experience/pub-golf')}>
        <Thumb photo="chips" width={56} />
        <span className="also-fit__text">
          <span className="type-caption">Also a good fit</span>
          <span className="type-headline">Pub Golf · £30</span>
        </span>
        <Icon name="next" />
      </button>
    </Screen>
  )
}
