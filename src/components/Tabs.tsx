import { cx } from './cx'
import './Tabs.css'

/** Switches between two or more lists on the same screen. */
export function Tabs<T extends string>({ tabs, active, onChange }: {
  tabs: { id: T; name: string }[]; active: T; onChange: (id: T) => void
}) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map(({ id, name }) => (
        <button
          key={id} type="button" role="tab" aria-selected={id === active}
          className={cx('tabs__tab', 'type-label', id === active && 'tabs__tab--active')}
          onClick={() => onChange(id)}
        >
          {name}
        </button>
      ))}
    </div>
  )
}
