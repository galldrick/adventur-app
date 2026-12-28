import { useState, type ReactNode } from 'react'
import { ActionBar } from '../components/ActionBar'
import { AnchorCard } from '../components/AnchorCard'
import { Avatar, AvatarStack } from '../components/Avatar'
import { BottomSheet } from '../components/BottomSheet'
import { Button, ButtonRow } from '../components/Button'
import { CardRow } from '../components/CardRow'
import { Chip, ChipRow } from '../components/Chip'
import { Confetti } from '../components/Confetti'
import { FactTile } from '../components/FactTile'
import { Field } from '../components/Field'
import { Glass } from '../components/Glass'
import { GroupedList } from '../components/GroupedList'
import { Icon, iconNames } from '../components/Icon'
import { CheckBadge, IconTile } from '../components/IconTile'
import { photoUrl, type PhotoName } from '../components/images'
import { ListRow } from '../components/ListRow'
import { NavBar } from '../components/NavBar'
import { OptionCard } from '../components/OptionCard'
import { PhotoCard } from '../components/PhotoCard'
import { Pill } from '../components/Pill'
import { PriceHighlight } from '../components/PriceHighlight'
import { ProgressBar } from '../components/ProgressBar'
import { Ring } from '../components/Ring'
import { Segments } from '../components/Segments'
import { StatTile } from '../components/StatTile'
import { StatusBar } from '../components/StatusBar'
import { TeamPattern, TeamSticker } from '../components/TeamPattern'
import { Ticket } from '../components/Ticket'
import { Timeline } from '../components/Timeline'
import { Toggle } from '../components/Toggle'
import { TopNav } from '../components/TopNav'
import './ComponentsPage.css'

const group: PhotoName[] = ['champ', 'run', 'chips', 'flash', 'champ']
const filters = [
  { label: 'All' }, { label: 'Daytime', icon: 'sun' }, { label: 'Night out', icon: 'moon' },
  { label: 'Teams', icon: 'users' },
] as const

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="components-page__section" id={title.split(' ')[1]}>
      <h2 className="type-t3">{title}</h2>
      {children}
    </section>
  )
}

/** Hidden page (#/components) showing every component and its variants. */
export function ComponentsPage() {
  const [filter, setFilter] = useState('All')
  const [someone, setSomeone] = useState(true)
  const [tier, setTier] = useState('Premium')
  const [pays, setPays] = useState(true)
  const [photos, setPhotos] = useState(false)
  const [saved, setSaved] = useState(false)
  const [sheet, setSheet] = useState<'light' | 'dark' | null>(null)
  const [drop, setDrop] = useState(0)
  const nothing = () => {}

  return (
    <>
      <StatusBar />
      <main className="components-page">
        <h1 className="type-t2">Components</h1>

        <Section title="0 Type and icons">
          <div className="components-page__stack">
            <span className="type-hero">Hero 64</span>
            <span className="type-big">Big 44</span>
            <span className="type-t2">Title 28</span>
            <span className="type-t3">Card title 22</span>
            <span className="type-headline">Headline 17</span>
            <span className="type-callout">Callout 15</span>
            <span className="type-label">Label 13</span>
            <span className="type-caption">Caption 12</span>
            <span className="type-button">Button 17</span>
          </div>
          {([16, 20, 24] as const).map((size) => (
            <div key={size} className="components-page__wrap" data-icons={size}>
              {iconNames.map((name) => <Icon key={name} name={name} size={size} />)}
            </div>
          ))}
          <div className="components-page__wrap">
            <Icon name="heart" filled /><Icon name="star" filled />
          </div>
        </Section>

        <Section title="1 StatusBar">
          <p className="components-page__note type-caption">
            Drawn on desktop only. On an iPhone the real one shows.
          </p>
          <StatusBar />
          <div className="components-page__panel components-page__panel--ink"><StatusBar tone="light" /></div>
        </Section>

        <Section title="2 Button">
          <div className="components-page__stack">
            <Button>Continue</Button>
            <Button icon="share">Share link again</Button>
            <Button variant="dark" icon="share">Share invite</Button>
            <ButtonRow>
              <Button variant="soft" icon="share">Share invite</Button>
              <Button variant="soft" icon="info">Get help</Button>
            </ButtonRow>
            <Button variant="ghost">Not now</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="components-page__panel components-page__panel--ink">
            <Button variant="on-dark" icon="grid">All challenges</Button>
            <Button variant="white">View booking</Button>
          </div>
        </Section>

        <Section title="3 Pill">
          <div className="components-page__wrap">
            <Pill variant="yellow" icon="star">Most booked for birthdays</Pill>
            <Pill variant="butter" icon="zap">2 dates left in March</Pill>
            <Pill icon="bell" onClick={nothing}>Nudge</Pill>
            <Pill variant="mint">Goes free</Pill>
            <Pill variant="mint" icon="check">Paid</Pill>
            <Pill variant="ink">Ink</Pill>
          </div>
          <div
            className="components-page__panel components-page__photo"
            style={{ backgroundImage: `url(${photoUrl('chips')})` }}
          >
            <div className="components-page__wrap">
              <Pill variant="glass" icon="pound">£20 budget left</Pill>
              <Pill variant="white">White</Pill>
              <Pill variant="on-dark">Challenge 3 of 8</Pill>
            </div>
          </div>
        </Section>

        <Section title="4 Chip">
          <ChipRow>
            {filters.map((f) => (
              <Chip
                key={f.label}
                icon={'icon' in f ? f.icon : undefined}
                active={filter === f.label}
                onClick={() => setFilter(f.label)}
              >
                {f.label}
              </Chip>
            ))}
          </ChipRow>
        </Section>

        <Section title="5 IconTile">
          <div className="components-page__panel components-page__panel--soft">
            <div className="components-page__wrap">
              {([32, 36, 40, 48, 56] as const).map((s) => <IconTile key={s} icon="zap" size={s} />)}
              <IconTile icon="gift" tone="yellow" />
              <IconTile icon="gift" tone="dark" />
              <IconTile icon="gift" tone="ink-yellow" shape="round" />
              <IconTile icon="plus" tone="ink" shape="control" size={48} label="More people" onClick={nothing} />
              <IconTile icon="minus" shape="control" size={48} label="Fewer people" onClick={nothing} />
              <CheckBadge />
            </div>
          </div>
        </Section>

        <Section title="6 Avatar">
          <div className="components-page__wrap">
            <Avatar photo="run" />
            <Avatar text="You" tone="yellow" ring />
            <Avatar text="J" tone="ink" size={48} />
            <Avatar icon="gift" tone="ink" />
            <Avatar photo="flash" size={64} />
          </div>
          <AvatarStack photos={group} more={4} />
        </Section>

        <Section title="7 ProgressBar">
          <ProgressBar value={8} max={11} label="Paid" />
          <div className="components-page__panel components-page__panel--ink">
            <ProgressBar value={8} max={11} track="dark" label="Paid" />
          </div>
          <div className="components-page__panel components-page__panel--soft">
            <ProgressBar value={620} max={620} height={10} track="white" label="Team 1" />
            <ProgressBar value={540} max={620} height={10} track="white" fill="ink" label="Team 2" />
          </div>
        </Section>

        <Section title="8 Segments">
          <Segments step={1} total={4} />
          <Segments step={3} total={4} />
          <Segments step={3} total={4} tone="forest" />
        </Section>

        <Section title="9 Ring">
          <div className="components-page__wrap" style={{ justifyContent: 'center' }}>
            <Ring value={960} max={1320} label="£960 of £1,320 paid">
              <span className="type-big">£960</span>
              <span className="components-page__note type-callout">of £1,320</span>
              <span className="components-page__strong type-label">8 of 11 paid</span>
            </Ring>
          </div>
          <div className="components-page__panel components-page__panel--ink">
            <Ring value={8} max={11} size={64} track="var(--dark-track)" />
          </div>
        </Section>

        <Section title="10 Glass">
          <div
            className="components-page__panel components-page__photo"
            style={{ backgroundImage: `url(${photoUrl('champ')})` }}
          >
            <Glass><span className="type-headline">Light glass</span></Glass>
            <Glass dark><span className="type-headline">Dark glass</span></Glass>
            <div className="components-page__wrap">
              <IconTile icon="back" tone="glass" shape="round" label="Back" onClick={nothing} />
              <IconTile icon="share" tone="glass" shape="round" label="Share" onClick={nothing} />
            </div>
          </div>
        </Section>

        <Section title="11 NavBar">
          <p className="components-page__note type-caption">
            Tabs lead nowhere yet. The screens arrive in later phases.
          </p>
          <NavBar active="Explore" />
        </Section>

        <Section title="12 TopNav">
          <TopNav
            title="Step 1 of 4 · about 2 minutes"
            onLeft={nothing}
            right={{ icon: 'close', label: 'Close', onClick: nothing }}
          />
          <TopNav title="Create account" onLeft={nothing} />
        </Section>

        <Section title="13 Field">
          <div className="components-page__stack">
            <Field label="Full name" defaultValue="Alex Morgan" />
            <Field label="Email" type="email" placeholder="alex@example.com" />
            <Field label="Password" type="password" defaultValue="adventurer" highlight />
          </div>
        </Section>

        <Section title="14 Toggle">
          <div className="components-page__wrap">
            <Toggle on={pays} onChange={setPays} label="Someone pays" />
            <Toggle on={photos} onChange={setPhotos} label="New photos" />
          </div>
        </Section>

        <Section title="15 Cards">
          <AnchorCard photo="champ" title="Budget vs Luxury" sub="Central London · 4–5 hours" onAction={nothing} />
          <CardRow>
            <OptionCard
              icon="gift" title="Yes, someone special" sub="They go free, the group splits it"
              selected={someone} onSelect={() => setSomeone(true)}
            />
            <OptionCard
              icon="users" title="No guest of honour" sub="Everyone pays the same"
              selected={!someone} onSelect={() => setSomeone(false)}
            />
          </CardRow>
          <CardRow>
            <OptionCard
              photo="run" title="Standard" sub="Challenges, live scoring, gallery"
              selected={tier === 'Standard'} onSelect={() => setTier('Standard')}
            >
              <PriceHighlight amount="£90" plain />
            </OptionCard>
            <OptionCard
              photo="champ" title="Premium" sub="Everything, plus finale venue and drinks"
              selected={tier === 'Premium'} onSelect={() => setTier('Premium')}
            >
              <PriceHighlight amount="£120" plain />
            </OptionCard>
          </CardRow>
          <CardRow>
            <FactTile icon="calendar" caption="Date" value="Sat 13 Mar" highlight />
            <FactTile icon="clock" caption="Starts" value="12:00" />
            <FactTile icon="pin" caption="Where" value="Central London" />
          </CardRow>
          <CardRow>
            <StatTile value="15/16" caption="challenges done" />
            <StatTile value="£38" caption="budget team spent" tone="butter" />
            <StatTile value="£410" caption="luxury team spent" />
          </CardRow>
          <div className="components-page__panel components-page__panel--ink">
            <CardRow>
              <StatTile score value={340} caption="Team 1" tone="yellow" />
              <StatTile score value={290} caption="Team 2" tone="dark" />
            </CardRow>
          </div>
          <Timeline
            items={[
              { icon: 'check', title: 'Today', sub: 'You pay £120 and share your link', done: true },
              { icon: 'bell', title: 'Until Tue 9 Mar', sub: 'Friends pay their own share. We remind them.' },
              { icon: 'pound', title: 'Tue 9 Mar', sub: 'Anything unpaid is charged to you' },
              { icon: 'star', title: 'Sat 13 Mar', sub: 'Your day out' },
            ]}
          />
          <ListRow
            leading={<Avatar photo="run" />} title="Ben Carter"
            trailing={<Pill icon="bell" onClick={nothing}>Nudge</Pill>}
          />
          <ListRow
            surface="butter" leading={<IconTile icon="zap" />} title="Not sure what to pick?"
            sub="3 questions, then your best match" arrow onClick={nothing}
          />
          <ListRow
            surface="butter" compact leading={<Avatar icon="gift" tone="ink" />}
            title="Jordan · guest of honour" sub="Surprise on · no invite sent" arrow onClick={nothing}
          />
          <ListRow
            surface="soft" strongSub leading={<IconTile icon="zap" />} title="Start event"
            sub="Unlocks on Sat 13 Mar. Only you can start it."
          />
          <ListRow
            surface="ink" leading={<IconTile icon="gift" tone="dark" />} title="Keep it a surprise"
            sub="Jordan gets no invite" trailing={<Toggle on label="Keep it a surprise" />}
          />
          <GroupedList title="Payments">
            <ListRow
              leading={<IconTile icon="pound" size={32} />} title="Someone pays"
              sub="When a friend pays their share"
              trailing={<Toggle on={pays} onChange={setPays} label="Someone pays" />}
            />
            <ListRow
              leading={<IconTile icon="camera" size={32} />} title="New photos"
              sub="When the gallery fills up"
              trailing={<Toggle on={photos} onChange={setPhotos} label="New photos" />}
            />
          </GroupedList>
          <div className="components-page__wrap">
            <PriceHighlight amount="£90" /><PriceHighlight amount="£120" plain />
          </div>
        </Section>

        <Section title="16 PhotoCard">
          <PhotoCard
            photo="champ" title="Budget vs Luxury" sub="Two teams, two budgets · 4–5 hrs"
            tag={<Pill variant="yellow" icon="star">Most booked for birthdays</Pill>}
            aside={<PriceHighlight amount="£90" />}
            saved={saved} onSave={() => setSaved(!saved)}
          />
        </Section>

        <Section title="17 BottomSheet">
          <ButtonRow>
            <Button variant="soft" onClick={() => setSheet('light')}>Open sheet</Button>
            <Button variant="dark" onClick={() => setSheet('dark')}>Open dark sheet</Button>
          </ButtonRow>
        </Section>

        <Section title="18 Ticket">
          <div className="components-page__panel components-page__panel--yellow">
            <div className="components-page__ticket">
              <Ticket
                photo="champ" title="Budget vs Luxury" sub="Sat 13 Mar · 12:00 · 12 people"
                caption="Invite code" value="K7Q 4MX" tilted
                aside={<IconTile icon="grid" size={48} tone="soft" shape="control" />}
              />
            </div>
          </div>
        </Section>

        <Section title="19 TeamPattern">
          <TeamPattern pattern="ink" className="components-page__pattern">
            <div className="components-page__sticker"><TeamSticker tone="yellow">Team 1</TeamSticker></div>
          </TeamPattern>
          <TeamPattern pattern="stripes" className="components-page__pattern">
            <div className="components-page__sticker"><TeamSticker tone="ink">Team 2</TeamSticker></div>
          </TeamPattern>
          <div className="components-page__panel components-page__panel--ink">
            <TeamPattern pattern="yellow" className="components-page__pattern" />
          </div>
        </Section>

        <Section title="20 Confetti">
          <div className="components-page__panel components-page__panel--yellow" style={{ height: 320 }}>
            <Confetti key={`light-${drop}`} />
          </div>
          <div className="components-page__panel components-page__panel--ink" style={{ height: 320 }}>
            <Confetti key={`dark-${drop}`} onDark />
          </div>
          <Button variant="soft" onClick={() => setDrop(drop + 1)}>Drop again</Button>
        </Section>

        <Section title="+ ActionBar">
          <div className="components-page__panel components-page__panel--soft" style={{ padding: 0 }}>
            <ActionBar summary={{ label: '11 pay · Jordan free', value: '£1,320' }}>
              <Button>Continue</Button>
            </ActionBar>
          </div>
        </Section>
      </main>

      {sheet && (
        <BottomSheet
          title={sheet === 'light' ? 'Invite your group' : undefined}
          label="Ben wants to run Team 1’s phone"
          tone={sheet}
          onClose={() => setSheet(null)}
        >
          <p className="type-callout">
            Priya’s battery is low. If you approve, Ben’s phone shows the challenges and submits for Team 1.
          </p>
          <ButtonRow>
            <Button variant="soft" onClick={() => setSheet(null)}>Not now</Button>
            <Button icon="check" onClick={() => setSheet(null)}>Approve</Button>
          </ButtonRow>
        </BottomSheet>
      )}
    </>
  )
}
