import { IconTile } from './IconTile'

type Props = { saved: boolean; onToggle: () => void; size?: 32 | 40 }

/** The round glass heart on photos. */
export function HeartButton({ saved, onToggle, size = 32 }: Props) {
  return (
    <IconTile
      icon="heart"
      size={size}
      tone="glass"
      shape="round"
      filled={saved}
      label={saved ? 'Remove from saved' : 'Save'}
      onClick={onToggle}
    />
  )
}
