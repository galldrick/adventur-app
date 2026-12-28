import type { ReactNode } from 'react'
import './Ring.css'

type Props = {
  value: number
  max?: number
  size?: number
  /** Defaults to the proportions in Figma: 8% of the size, 10% for small rings. */
  thickness?: number
  fill?: string
  track?: string
  label?: string
  children?: ReactNode
}

export function Ring({
  value, max = 100, size = 220, thickness = size * (size < 100 ? 0.1 : 0.08),
  fill = 'var(--yellow)', track = 'var(--soft)', label, children,
}: Props) {
  const circle = {
    cx: size / 2, cy: size / 2, r: (size - thickness) / 2, fill: 'none', strokeWidth: thickness,
  }
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg className="ring__svg" width={size} height={size} role="img" aria-label={label ?? `${value} of ${max}`}>
        <circle {...circle} stroke={track} />
        <circle
          {...circle}
          className="ring__fill"
          stroke={fill}
          pathLength={100}
          strokeDasharray={`${(value / max) * 100} 100`}
        />
      </svg>
      {children && <div className="ring__content">{children}</div>}
    </div>
  )
}
