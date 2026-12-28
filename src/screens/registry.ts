import { promo } from '../data/booking'
import { initialState, type PrototypeState } from '../state/prototype'

export type ScreenEntry = {
  name: string
  /** The label in Figma: flow ID and what it is. */
  flow: string
  section: string
  phase: number
  path: string
  /** Prototype state this screen needs to look as it does in Figma. */
  needs?: Partial<PrototypeState>
}

/** Every screen in docs/screens.md, except the lock screen, which is only an illustration. */
export const screens: ScreenEntry[] = [
  {
    name: 'Welcome', flow: 'A2 · Welcome', section: 'First open', phase: 3,
    path: '/welcome',
    needs: { signedIn: false },
  },
  {
    name: 'Sign in', flow: 'B3a · Sign in', section: 'First open', phase: 3,
    path: '/sign-in',
    needs: { signedIn: false },
  },
  {
    name: 'Create account', flow: 'B3a · Create account (email)', section: 'First open', phase: 3,
    path: '/create-account',
    needs: { signedIn: false },
  },
  {
    name: 'Check email', flow: 'B3a · Email code or magic link', section: 'First open', phase: 3,
    path: '/check-email?code=4812',
    needs: { signedIn: false },
  },
  {
    name: 'Notifications', flow: 'E6a · Notifications permission', section: 'First open', phase: 3,
    path: '/notifications-permission',
  },
  {
    name: 'Invite code', flow: 'E1 · Invite code', section: 'First open', phase: 3,
    path: '/invite?code=K7Q4MX',
  },
  {
    name: 'Explore', flow: 'B1 · Explore', section: 'Browse', phase: 3,
    path: '/explore',
    needs: { role: 'organiser', signedIn: true },
  },
  {
    name: 'Filters', flow: 'B1 · Filters (sheet)', section: 'Browse', phase: 3,
    path: '/explore/filters',
  },
  {
    name: 'Search', flow: 'B1 · Search', section: 'Browse', phase: 3,
    path: '/search?q=pub',
  },
  {
    name: 'Results', flow: 'B1 · Results', section: 'Browse', phase: 3,
    path: '/results',
  },
  {
    name: 'No results', flow: 'B1 · No results', section: 'Browse', phase: 3,
    path: '/results/none',
  },
  {
    name: 'Saved', flow: 'B2a · Saved', section: 'Browse', phase: 3,
    path: '/saved',
    needs: { signedIn: true },
  },
  {
    name: 'Saved signed out', flow: 'B2b · Saved, signed out', section: 'Browse', phase: 3,
    path: '/saved',
    needs: { signedIn: false },
  },
  {
    name: 'Match Q1', flow: 'B1 · Match question 1 · Group size', section: 'Browse', phase: 3,
    path: '/match/1',
  },
  {
    name: 'Match Q2', flow: 'B1 · Match question 2 · Budget', section: 'Browse', phase: 3,
    path: '/match/2',
  },
  {
    name: 'Match Q3', flow: 'B1 · Match question 3 · Type of day', section: 'Browse', phase: 3,
    path: '/match/3',
  },
  {
    name: 'Match result', flow: 'B1 · Match result', section: 'Browse', phase: 3,
    path: '/match/result',
  },
  {
    name: 'Experience', flow: 'B2 · Experience page (full scroll)', section: 'Browse', phase: 3,
    path: '/experience/budget-vs-luxury',
  },
  {
    name: 'Reviews', flow: 'B2 · Reviews and photos', section: 'Browse', phase: 3,
    path: '/experience/budget-vs-luxury/reviews',
  },
  {
    name: 'Book 1', flow: 'C1 · Step 1 · Date, group, tier', section: 'Booking', phase: 4,
    path: '/book/1',
  },
  {
    name: 'Book 2', flow: 'C2 · Step 2 · Guest of honour', section: 'Booking', phase: 4,
    path: '/book/2',
  },
  {
    name: 'Book 3', flow: 'C3 · Step 3 · How you pay', section: 'Booking', phase: 4,
    path: '/book/3',
  },
  {
    name: 'Promo code', flow: 'C3 · Promo or gift code (sheet)', section: 'Booking', phase: 4,
    path: '/book/3/promo',
    needs: { draft: { ...initialState.draft, promo: promo.code } },
  },
  {
    name: 'Book 4', flow: 'C4 · Step 4 · Check and pay', section: 'Booking', phase: 4,
    path: '/book/4',
  },
  {
    name: 'Processing', flow: 'C5 · Booking in progress', section: 'Booking', phase: 4,
    path: '/book/processing',
  },
  {
    name: 'Payment failed', flow: 'C5a · Payment failed', section: 'Booking', phase: 4,
    path: '/book/failed',
  },
  {
    name: 'Booked', flow: "C6 · You're booked", section: 'Booking', phase: 4,
    path: '/book/done',
  },
  {
    name: 'Share invite', flow: 'C6 · Share invite (sheet)', section: 'Booking', phase: 4,
    path: '/book/done/share',
  },
  {
    name: 'Bookings', flow: 'D1 · Bookings tab', section: 'Organiser', phase: 5,
    path: '/bookings',
    needs: { role: 'organiser', bookingMade: true },
  },
  {
    name: 'Bookings empty', flow: 'D1 · Bookings, empty', section: 'Organiser', phase: 5,
    path: '/bookings',
    needs: { role: 'organiser', bookingMade: false },
  },
  {
    name: 'Booking detail', flow: 'D1 · Booking detail (organiser, full scroll)', section: 'Organiser', phase: 5,
    path: '/booking/budget-vs-luxury-13-mar',
    needs: { role: 'organiser', bookingMade: true },
  },
  {
    name: 'Group payments', flow: 'D2 · Group payments', section: 'Organiser', phase: 5,
    path: '/booking/budget-vs-luxury-13-mar/payments',
    needs: { role: 'organiser', bookingMade: true },
  },
  {
    name: 'Add group', flow: 'D3a · Add your group (pay in full, over £X)', section: 'Organiser', phase: 5,
    path: '/booking/budget-vs-luxury-13-mar/add-group?name=Mia%20Lewis&email=mia@',
  },
  {
    name: 'Guest of honour', flow: 'D4a · Guest of honour', section: 'Organiser', phase: 5,
    path: '/booking/budget-vs-luxury-13-mar/guest-of-honour',
  },
  {
    name: 'Inbox', flow: 'F2 · Notifications inbox', section: 'Organiser', phase: 5,
    path: '/inbox',
  },
  {
    name: 'Deadline', flow: 'D6 · Deadline warning', section: 'Organiser', phase: 5,
    path: '/booking/budget-vs-luxury-13-mar/deadline',
  },
  {
    name: 'Get ready', flow: 'F3 · Get ready (day before)', section: 'Organiser', phase: 5,
    path: '/booking/budget-vs-luxury-13-mar/get-ready',
    needs: { role: 'organiser', paid: 11 },
  },
  {
    name: 'Web join', flow: 'E2 · Guest joins on the web', section: 'Guests', phase: 6,
    path: '/j/K7Q4MX',
    needs: { role: 'guest', guest: { paid: false, updates: 'none' } },
  },
  {
    name: 'Web paid', flow: "E5 · You're in (web)", section: 'Guests', phase: 6,
    path: '/j/K7Q4MX/paid',
    needs: { role: 'guest', guest: { paid: true, updates: 'none' } },
  },
  {
    name: 'Guest preview', flow: 'E3 · Booking preview (app)', section: 'Guests', phase: 6,
    path: '/join/K7Q4MX',
    needs: { role: 'guest', guest: { paid: false, updates: 'none' } },
  },
  {
    name: 'Pay sheet', flow: 'E4a · Pay your share (sheet)', section: 'Guests', phase: 6,
    path: '/join/K7Q4MX/pay',
    needs: { role: 'guest', guest: { paid: false, updates: 'none' } },
  },
  {
    name: "You're in", flow: "E5–E6 · You're in (app)", section: 'Guests', phase: 6,
    path: '/join/K7Q4MX/done',
    needs: { role: 'guest', guest: { paid: true, updates: 'none' } },
  },
  {
    name: 'Email updates', flow: 'E6b · Updates by email', section: 'Guests', phase: 6,
    path: '/join/K7Q4MX/email',
    needs: { role: 'guest', guest: { paid: true, updates: 'none' } },
  },
  {
    name: 'Guest before', flow: 'E7 · Guest, before the day', section: 'Guests', phase: 6,
    path: '/bookings',
    needs: { role: 'guest', guest: { paid: true, updates: 'none' } },
  },
  {
    name: 'Guest booking', flow: 'E7 · Booking detail (guest)', section: 'Guests', phase: 6,
    path: '/booking/budget-vs-luxury-13-mar',
    needs: { role: 'guest', guest: { paid: true, updates: 'none' } },
  },
  {
    name: 'Start event', flow: 'G1 · Start event', section: 'On the day', phase: 7,
    path: '/day/start',
    needs: { role: 'organiser', gameDay: true },
  },
  {
    name: 'Quick check', flow: 'G2 · Quick check', section: 'On the day', phase: 7,
    path: '/day/check',
    needs: { role: 'organiser', gameDay: true },
  },
  {
    name: 'Reveal', flow: 'G3a · Reveal', section: 'On the day', phase: 7,
    path: '/day/reveal',
    needs: { gameDay: true, surprise: true },
  },
  {
    name: 'Drawing teams', flow: 'G4a · Drawing teams', section: 'On the day', phase: 7,
    path: '/day/drawing',
    needs: { gameDay: true },
  },
  {
    name: 'Teams', flow: 'G4a · Teams', section: 'On the day', phase: 7,
    path: '/day/teams',
    needs: { gameDay: true },
  },
  {
    name: 'How it works', flow: 'G5 · How it works', section: 'On the day', phase: 7,
    path: '/day/how-it-works',
    needs: { gameDay: true },
  },
  {
    name: 'Live game', flow: 'H1 · Live game (team phone)', section: 'Live', phase: 7,
    path: '/game',
    needs: { gameDay: true, game: { stage: 'playing', lunchDone: false } },
  },
  {
    name: 'Camera', flow: 'H1 · Photo proof camera', section: 'Live', phase: 7,
    path: '/game/camera',
    needs: { gameDay: true, game: { stage: 'playing', lunchDone: false } },
  },
  {
    name: 'Submitted', flow: 'H1 · Challenge submitted', section: 'Live', phase: 7,
    path: '/game/submitted',
    needs: { gameDay: true, game: { stage: 'playing', lunchDone: true } },
  },
  {
    name: 'Challenges', flow: 'H1 · All challenges', section: 'Live', phase: 7,
    path: '/game/challenges',
    needs: { gameDay: true, game: { stage: 'playing', lunchDone: false } },
  },
  {
    name: 'Scoreboard', flow: 'H1 · Scoreboard', section: 'Live', phase: 7,
    path: '/game/scores',
    needs: { gameDay: true, game: { stage: 'playing', lunchDone: true } },
  },
  {
    name: 'Late join', flow: "H3 · Late join QR (organiser's phone)", section: 'Live', phase: 7,
    path: '/game/late-join',
    needs: { role: 'organiser', gameDay: true, game: { stage: 'playing', lunchDone: true } },
  },
  {
    name: 'Assigned', flow: 'H3a · Late joiner assigned', section: 'Live', phase: 7,
    path: '/game/assigned',
    needs: { role: 'late', gameDay: true, game: { stage: 'playing', lunchDone: true } },
  },
  {
    name: 'Spectator', flow: 'H3b · Spectator (view only)', section: 'Live', phase: 7,
    path: '/game/watch',
    needs: { role: 'spectator', gameDay: true, game: { stage: 'playing', lunchDone: true } },
  },
  {
    name: 'Handover', flow: 'H2b · Handover request (sheet)', section: 'Live', phase: 7,
    path: '/game/handover',
    needs: { role: 'organiser', gameDay: true, game: { stage: 'playing', lunchDone: false } },
  },
  {
    name: 'End event', flow: 'H4 · End event (sheet)', section: 'Live', phase: 7,
    path: '/game/end',
    needs: { role: 'organiser', gameDay: true, game: { stage: 'playing', lunchDone: true } },
  },
  {
    name: 'Final results', flow: 'I1 · Results', section: 'After the day', phase: 8,
    path: '/results/budget-vs-luxury-13-mar',
    needs: { gameDay: true, game: { stage: 'finished', lunchDone: true } },
  },
  {
    name: 'Share results', flow: 'I2 · Share results', section: 'After the day', phase: 8,
    path: '/results/budget-vs-luxury-13-mar/share',
    needs: { game: { stage: 'finished', lunchDone: true } },
  },
  {
    name: 'Gallery', flow: 'I3a · Gallery', section: 'After the day', phase: 8,
    path: '/gallery/budget-vs-luxury-13-mar',
    needs: { signedIn: true, game: { stage: 'finished', lunchDone: true } },
  },
  {
    name: 'Photo viewer', flow: 'I3a · Photo viewer', section: 'After the day', phase: 8,
    path: '/gallery/budget-vs-luxury-13-mar/12',
    needs: { signedIn: true, game: { stage: 'finished', lunchDone: true } },
  },
  {
    name: 'Upload', flow: 'I4 · Upload photos', section: 'After the day', phase: 8,
    path: '/gallery/budget-vs-luxury-13-mar/upload',
    needs: { signedIn: true, game: { stage: 'finished', lunchDone: true } },
  },
  {
    name: 'Gallery locked', flow: 'I3b · Gallery needs an account', section: 'After the day', phase: 8,
    path: '/gallery/budget-vs-luxury-13-mar',
    needs: { signedIn: false, game: { stage: 'finished', lunchDone: true } },
  },
  {
    name: 'Gallery reminder', flow: 'I5 · Before photos are deleted', section: 'After the day', phase: 8,
    path: '/gallery/budget-vs-luxury-13-mar/reminder',
    needs: { game: { stage: 'finished', lunchDone: true } },
  },
  {
    name: 'Archived', flow: 'I6 · Past and archived', section: 'After the day', phase: 8,
    path: '/bookings?tab=past',
    needs: { signedIn: true, game: { stage: 'finished', lunchDone: true } },
  },
  {
    name: 'Profile', flow: 'Profile', section: 'Profile and settings', phase: 8,
    path: '/profile',
  },
  {
    name: 'Edit profile', flow: 'Edit profile', section: 'Profile and settings', phase: 8,
    path: '/profile/edit',
  },
  {
    name: 'Payment methods', flow: 'Payment methods', section: 'Profile and settings', phase: 8,
    path: '/profile/payment',
  },
  {
    name: 'Notification settings', flow: 'Notification settings', section: 'Profile and settings', phase: 8,
    path: '/profile/notifications',
  },
  {
    name: 'Help', flow: 'Help and support', section: 'Profile and settings', phase: 8,
    path: '/help',
  },
  {
    name: 'Account', flow: 'Account', section: 'Profile and settings', phase: 8,
    path: '/profile/account',
  },
]
