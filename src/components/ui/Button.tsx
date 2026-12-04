import type { ReactNode } from 'react'
import './Button.css'

type ButtonProps = {
  children: ReactNode
}

export default function Button({ children }: ButtonProps) {
  return (
    <button type="button" className="ui-button">
      {children}
    </button>
  )
}
