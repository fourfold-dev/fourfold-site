import type { ReactNode } from 'react'
import './Chip.css'
type ChipProps = {
  children: ReactNode
}

export default function Chip({ children }: ChipProps) {
  return <span className="ui-chip">{children}</span>
}
