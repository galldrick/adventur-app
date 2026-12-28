import type { CSSProperties } from 'react'
import { cx } from './cx'
import './Confetti.css'

/** x and y are percentages of the area; the resting places come from "You're booked" in Figma. */
export type ConfettiPiece = { x: number; y: number; turn: number; colour?: 'ink' | 'white' | 'yellow' }

const booked: ConfettiPiece[] = [
  { x: 10.9, y: 13.8, turn: -20 }, { x: 82.7, y: 16.6, turn: 30 }, { x: 19.1, y: 60.3, turn: -45 },
  { x: 82, y: 55, turn: -15 }, { x: 52.2, y: 10.1, turn: -60 }, { x: 6.8, y: 38.9, turn: 20 },
  { x: 90.1, y: 37.1, turn: -30 },
]

const colours = [
  ['ink', 'white', 'white', 'ink', 'white', 'ink', 'white'],
  ['yellow', 'white', 'yellow', 'white', 'yellow', 'white', 'yellow'],
]

type Props = { pieces?: ConfettiPiece[]; onDark?: boolean; large?: boolean }

/** Falls once, then stays put. Needs a parent with a position. */
export function Confetti({ pieces = booked, onDark = false, large }: Props) {
  const palette = colours[onDark ? 1 : 0]
  return (
    <div className="confetti" aria-hidden>
      {pieces.map(({ x, y, turn, colour }, i) => (
        <span
          key={i}
          className={cx('confetti__piece', large && 'confetti__piece--large', `confetti__piece--${colour ?? palette[i % palette.length]}`)}
          style={{
            left: `${x}%`, top: `${y}%`, animationDelay: `${i * 60}ms`, '--turn': `${turn}deg`,
          } as CSSProperties}
        />
      ))}
    </div>
  )
}
