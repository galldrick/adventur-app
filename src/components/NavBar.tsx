import { NavLink } from 'react-router-dom'
import { cx } from './cx'
import { Icon, type IconName } from './Icon'
import './Glass.css'
import './NavBar.css'

const items: { label: string; icon: IconName; to: string }[] = [
  { label: 'Explore', icon: 'compass', to: '/explore' },
  { label: 'Saved', icon: 'heart', to: '/saved' },
  { label: 'Bookings', icon: 'ticket', to: '/bookings' },
  { label: 'Profile', icon: 'user', to: '/profile' },
]

export type NavTab = 'Explore' | 'Saved' | 'Bookings' | 'Profile'

type Props = {
  /** Forces a tab to look active on screens that live outside its address. */
  active?: NavTab
}

export function NavBar({ active }: Props) {
  return (
    <nav className="nav-bar glass" aria-label="Main">
      {items.map(({ label, icon, to }) => (
        <NavLink
          key={label}
          to={to}
          className={({ isActive }) =>
            cx('nav-bar__item', (active ? active === label : isActive) && 'active')}
        >
          <Icon name={icon} size={24} />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
