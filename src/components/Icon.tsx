import {
  ArrowRight, Bell, Camera, Check, ChevronLeft, ChevronRight, Clock, Compass, History, Info,
  LayoutGrid, MapPin, Minus, Moon, Plus, Search, Share, Sun, Ticket, TrendingUp, Users, X,
} from 'lucide-react'
import {
  CalendarIcon, GiftIcon, HeartIcon, PoundIcon, SlidersIcon, StarIcon, TrophyIcon, UserIcon, ZapIcon,
} from './figmaIcons'

/** Names match the "icon/…" layers in Figma. */
const icons = {
  arrow: ArrowRight, back: ChevronLeft, bell: Bell, calendar: CalendarIcon, camera: Camera,
  check: Check, clock: Clock, close: X, compass: Compass, gift: GiftIcon, grid: LayoutGrid,
  heart: HeartIcon, history: History, info: Info, minus: Minus, moon: Moon, next: ChevronRight,
  pin: MapPin, plus: Plus, pound: PoundIcon, search: Search, share: Share,
  sliders: SlidersIcon, star: StarIcon, sun: Sun, ticket: Ticket, trend: TrendingUp,
  trophy: TrophyIcon, user: UserIcon, users: Users, zap: ZapIcon,
}

export type IconName = keyof typeof icons
export const iconNames = Object.keys(icons) as IconName[]

type Props = {
  name: IconName
  size?: 16 | 20 | 24
  /** Yellow fill with an ink outline, for saved hearts and stars. `solid` is all one colour. */
  filled?: boolean | 'solid'
}

export function Icon({ name, size = 20, filled }: Props) {
  const Glyph = icons[name]
  return (
    <Glyph
      size={size}
      strokeWidth={size === 16 ? 1.5 : 1.75}
      absoluteStrokeWidth
      fill={filled === 'solid' ? 'currentColor' : filled ? 'var(--yellow)' : 'none'}
      style={{ flexShrink: 0 }}
      aria-hidden
    />
  )
}
