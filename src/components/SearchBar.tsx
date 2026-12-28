import type { InputHTMLAttributes, ReactNode, Ref } from 'react'
import { Icon } from './Icon'
import { IconTile } from './IconTile'
import './SearchBar.css'

/** Looks like a search field but opens the search screen. */
export function SearchButton({ onSearch, onFilter }: { onSearch: () => void; onFilter: () => void }) {
  return (
    <div className="search-bar search-bar--button">
      <button type="button" className="search-bar__open" onClick={onSearch}>
        <Icon name="search" />
        Search days out
      </button>
      <IconTile icon="sliders" shape="control" label="Filters" onClick={onFilter} />
    </div>
  )
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & { inputRef?: Ref<HTMLInputElement>; aside: ReactNode }

export function SearchInput({ inputRef, aside, ...input }: InputProps) {
  return (
    <div className="search-line">
      <label className="search-bar search-bar--input">
        <Icon name="search" />
        <input ref={inputRef} className="search-bar__input" aria-label="Search days out" {...input} />
      </label>
      {aside}
    </div>
  )
}

/** Plain grey version, not filled in yet. */
export function QuietSearch({ placeholder }: { placeholder: string }) {
  return (
    <label className="search-bar search-bar--input search-bar--quiet">
      <Icon name="search" />
      <input className="search-bar__input" aria-label={placeholder} placeholder={placeholder} />
    </label>
  )
}

/** What was searched for, at the top of the results. */
export function SearchSummary({ title, sub, onClick }: { title: string; sub: string; onClick: () => void }) {
  return (
    <button type="button" className="search-summary" onClick={onClick}>
      <span className="type-headline">{title}</span>
      <span className="search-summary__sub type-caption">{sub}</span>
    </button>
  )
}
