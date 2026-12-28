import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ActionBar } from '../../components/ActionBar'
import { AvatarStack } from '../../components/Avatar'
import { Button } from '../../components/Button'
import { CardRow } from '../../components/CardRow'
import { CardGrid, PhotoOption } from '../../components/ExperienceCards'
import type { IconName } from '../../components/Icon'
import type { PhotoName } from '../../components/images'
import { Heading, Screen } from '../../components/Screen'
import { Segments } from '../../components/Segments'
import { Slider } from '../../components/Slider'
import { BigOption, ChoiceTile, Note } from '../../components/Tiles'
import { TopNav } from '../../components/TopNav'
import { useGoBack } from '../../components/useGoBack'
import { experiences } from '../../data/experiences'
import { pounds } from '../../state/derived'
import type { MatchKind, PrototypeState } from '../../state/prototype'
import { usePrototype } from '../../state/PrototypeProvider'
import './Browse.css'

type Answers = PrototypeState['match']

function useMatch() {
  const { state, update } = usePrototype()
  return [state.match, (part: Partial<Answers>) => update({ match: { ...state.match, ...part } })] as const
}

function Question({ step, time, overline, title, button, children }: {
  step: 1 | 2 | 3; time: string; overline?: string; title: string; button: ReactNode; children: ReactNode
}) {
  const navigate = useNavigate()
  const goBack = useGoBack()
  return (
    <Screen footer={<ActionBar>{button}</ActionBar>}>
      <TopNav
        title={`Find your day · ${time}`}
        onLeft={goBack}
        right={{ icon: 'close', label: 'Close', onClick: () => navigate('/explore') }}
      />
      <Segments step={step} total={3} />
      <Heading overline={overline ?? `Question ${step} of 3`} title={title} />
      {children}
    </Screen>
  )
}

const sizes: { id: Answers['size']; sub: string; photos: PhotoName[]; more: number | string }[] = [
  { id: '4–6', sub: 'A few of us', photos: ['run', 'chips', 'flash'], more: '4' },
  { id: '7–15', sub: 'A proper group', photos: ['champ', 'run', 'chips', 'flash'], more: 8 },
  { id: '16+', sub: 'Everyone', photos: ['flash', 'champ', 'run', 'chips'], more: 12 },
]

export function MatchSize() {
  const [answers, answer] = useMatch()
  const navigate = useNavigate()
  return (
    <Question
      step={1}
      time="about 30 seconds"
      title="How many of you are going?"
      button={<Button onClick={() => navigate('/match/2')}>Next · 2 to go</Button>}
    >
      {sizes.map(({ id, sub, photos, more }) => (
        <BigOption
          key={id}
          title={id}
          sub={sub}
          aside={<AvatarStack photos={photos} more={more} size={32} />}
          selected={answers.size === id}
          onSelect={() => answer({ size: id })}
        />
      ))}
      <Note icon="info">You can change the number when you book.</Note>
    </Question>
  )
}

/** Figma puts £80 just past the middle of a £20 to £150 line, so each half has its own scale. */
const MIDDLE = { at: 0.62, price: 80 }
const toPosition = (price: number) =>
  price <= MIDDLE.price
    ? ((price - 20) / (MIDDLE.price - 20)) * MIDDLE.at
    : MIDDLE.at + ((price - MIDDLE.price) / (150 - MIDDLE.price)) * (1 - MIDDLE.at)
const toPrice = (at: number) => {
  const price = at <= MIDDLE.at
    ? 20 + (at / MIDDLE.at) * (MIDDLE.price - 20)
    : MIDDLE.price + ((at - MIDDLE.at) / (1 - MIDDLE.at)) * (150 - MIDDLE.price)
  return Math.round(price / 5) * 5
}

// TODO(decision): what each shortcut means in pounds isn't defined
const budgets = [
  { symbol: '£', title: 'Keep it cheap', price: 40, upTo: 50 },
  { symbol: '££', title: 'Treat ourselves', price: 80, upTo: 100 },
  { symbol: '£££', title: 'Go all out', price: 150, upTo: 150 },
]

export function MatchBudget() {
  const [answers, answer] = useMatch()
  const navigate = useNavigate()
  const { budget } = answers
  const level = budgets.find((b) => budget <= b.upTo)
  const days = Object.values(experiences)
  const fitting = days.filter((d) => d.price <= budget).length
  return (
    <Question
      step={2}
      time="about 20 seconds"
      title="What’s the budget each?"
      button={<Button onClick={() => navigate('/match/3')}>Next · 1 to go</Button>}
    >
      <div className="budget">
        <span className="type-caption">Up to</span>
        <span className="budget__amount type-hero">{pounds(budget)}</span>
        <span className="type-label">per person</span>
      </div>
      <Slider
        label="Budget per person"
        valueText={pounds(budget)}
        position={toPosition(budget)}
        onMove={(at) => answer({ budget: toPrice(at) })}
      />
      <div className="budget-ends type-caption"><span>£20</span><span>£150+</span></div>
      <CardRow>
        {budgets.map((b) => (
          <ChoiceTile
            key={b.symbol} symbol={b.symbol} title={b.title}
            selected={b === level} onSelect={() => answer({ budget: b.price })}
          />
        ))}
      </CardRow>
      <Note icon="info">{fitting} of our {days.length} days out fit this budget.</Note>
    </Question>
  )
}

const kinds: { id: MatchKind; label: string; icon: IconName; photo?: PhotoName }[] = [
  { id: 'daytime', label: 'Daytime', icon: 'sun', photo: 'run' },
  { id: 'night', label: 'Night out', icon: 'moon', photo: 'flash' },
  { id: 'competitive', label: 'Competitive', icon: 'trophy', photo: 'champ' },
  { id: 'surprise', label: 'Surprise me', icon: 'gift' },
]

export function MatchKinds() {
  const [answers, answer] = useMatch()
  const navigate = useNavigate()
  const toggle = (id: MatchKind) =>
    answer({
      kinds: answers.kinds.includes(id) ? answers.kinds.filter((k) => k !== id) : [...answers.kinds, id],
    })
  return (
    <Question
      step={3}
      time="last one"
      overline="Question 3 of 3 · pick any"
      title="What kind of day?"
      button={<Button icon="zap" onClick={() => navigate('/match/result')}>Show my match</Button>}
    >
      <CardGrid>
        {kinds.map(({ id, ...kind }) => (
          <PhotoOption key={id} {...kind} selected={answers.kinds.includes(id)} onSelect={() => toggle(id)} />
        ))}
      </CardGrid>
    </Question>
  )
}
