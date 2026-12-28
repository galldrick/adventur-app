import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { AvatarStack } from '../../components/Avatar'
import { Button } from '../../components/Button'
import { CardRow } from '../../components/CardRow'
import { HeartButton } from '../../components/HeartButton'
import { CardGrid } from '../../components/ExperienceCards'
import { Icon } from '../../components/Icon'
import { IconTile } from '../../components/IconTile'
import { photoUrl } from '../../components/images'
import { ListRow } from '../../components/ListRow'
import { OptionCard } from '../../components/OptionCard'
import { Pill } from '../../components/Pill'
import { PriceHighlight } from '../../components/PriceHighlight'
import { ReviewCard } from '../../components/Reviews'
import { Screen, Section } from '../../components/Screen'
import { StatusBar } from '../../components/StatusBar'
import { InfoTile, StepTile, TextButton } from '../../components/Tiles'
import { useGoBack } from '../../components/useGoBack'
import { reviews } from '../../data/browse'
import { booking } from '../../data/booking'
import { experiences, placeholderRating, tiers, type Experience as Day, type TierId } from '../../data/experiences'
import { pounds } from '../../state/derived'
import { initialState } from '../../state/prototype'
import { usePrototype } from '../../state/PrototypeProvider'
import { useSaved } from '../../state/useSaved'
import './Experience.css'

export function Experience() {
  const { id } = useParams()
  const day = Object.values(experiences).find((e) => e.id === id)
  return day ? <ExperiencePage key={day.id} day={day} /> : <Navigate to="/explore" replace />
}

/**
 * Only Budget vs Luxury is designed. The other days out use the same page
 * with the facts we have, and leave out whatever hasn't been written.
 */
function ExperiencePage({ day }: { day: Day }) {
  const { state, update } = usePrototype()
  const { isSaved, toggle } = useSaved()
  const navigate = useNavigate()
  const goBack = useGoBack()
  const [tier, setTier] = useState<TierId>()
  const designed = day.id === 'budget-vs-luxury'
  const openReviews = () => navigate(`/experience/${day.id}/reviews`)

  const checkDates = () => {
    // A different day out starts a new booking
    if (state.draft.experience !== day.id) {
      update({ draft: { ...initialState.draft, experience: day.id, tier: state.draft.tier } })
    }
    navigate('/book/1')
  }

  const pickTier = (picked: TierId) => {
    setTier(picked)
    update({ draft: { ...state.draft, tier: picked } })
  }

  const hero = (
    <div className="experience-hero">
      <div className="experience-hero__photo">
        {day.photo ? <img src={photoUrl(day.photo)} alt="" /> : <Icon name="zap" size={24} />}
      </div>
      <StatusBar tone="light" overlay />
      <div className="experience-hero__buttons">
        <IconTile icon="back" tone="glass" shape="round" label="Back" onClick={goBack} />
        {/* TODO(decision): sharing a day out before booking has no design yet */}
        <IconTile icon="share" tone="glass" shape="round" label="Share" onClick={() => {}} />
        <HeartButton size={40} saved={isSaved(day.id)} onToggle={() => toggle(day.id)} />
      </div>
      {designed && (
        <>
          <div className="experience-hero__thumbs">
            {(['run', 'chips', 'flash'] as const).map((photo) => (
              <img key={photo} className="experience-hero__thumb" src={photoUrl(photo)} alt="" />
            ))}
          </div>
          <div className="experience-hero__count"><Pill variant="glass">1 / 8</Pill></div>
        </>
      )}
    </div>
  )

  const footer = (
    <div className="experience-bar">
      <div className="experience-bar__price">
        <span className="type-caption">From</span>
        <PriceHighlight amount={pounds(day.price)} />
      </div>
      <Button icon="calendar" onClick={checkDates}>Check dates</Button>
    </div>
  )

  return (
    <Screen hero={hero} footer={footer}>
      <div className="experience">
        <div className="experience__intro">
          <h1 className="type-t2">{day.name}</h1>
          <div className="experience__meta">
            {/* TODO(decision): the rating and review count are placeholders */}
            {designed && (
              <>
                <Icon name="star" size={16} filled />
                <span className="type-label">{placeholderRating.score}</span>
                <span>{placeholderRating.reviews} reviews</span>
              </>
            )}
            <Pill variant="mint" icon="check">{day.free}</Pill>
          </div>
          <p className="experience__text type-callout">
            {designed
              ? 'Two teams, the same challenges, wildly different budgets. One team gets £20, the other gets the good stuff.'
              : day.sub}
          </p>
        </div>
        <CardGrid>
          <InfoTile icon="clock" caption="Length" value={day.length} />
          {day.group && <InfoTile icon="users" caption="Group" value={day.group} />}
          <InfoTile icon="pin" caption="Where" value={booking.place} />
          {/* TODO(decision): the fourth fact is a placeholder */}
          {designed && <InfoTile icon="calendar" caption="Runs" value="Sat and Sun" />}
        </CardGrid>
        {designed && (
          <Section title="How the day works">
            <CardRow>
              <StepTile step={1} title="Teams drawn" text="When everyone’s together" />
              <StepTile step={2} title="Challenges" text="Same tasks, two budgets" />
              <StepTile step={3} title="Finale" text="Scores and a winner" />
            </CardRow>
          </Section>
        )}
        <ListRow
          surface="butter"
          leading={<AvatarStack first="You" photos={['champ', 'run']} more={9} size={32} />}
          title="Split it with your group"
          sub={`You pay ${pounds(day.price)} today. Everyone else pays from your link.`}
        />
        {designed && (
          <>
            <Section title="Choose a tier">
              <CardRow>
                {(['standard', 'premium'] as const).map((t) => (
                  <OptionCard
                    key={t}
                    photo={tiers[t].photo}
                    photoHeight={90}
                    title={tiers[t].name}
                    sub={t === 'premium' ? 'Adds finale venue and drinks' : tiers[t].about}
                    selected={tier === t}
                    onSelect={() => pickTier(t)}
                  >
                    <PriceHighlight amount={pounds(tiers[t].price)} />
                  </OptionCard>
                ))}
              </CardRow>
            </Section>
            <Section
              title="What groups say"
              aside={<TextButton quiet onClick={openReviews}>See all {placeholderRating.reviews}</TextButton>}
            >
              <ReviewCard {...reviews.featured} stars />
            </Section>
          </>
        )}
      </div>
    </Screen>
  )
}
