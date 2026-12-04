import type { MouseEventHandler, ReactNode } from 'react'
import './Button.css'

type ButtonProps = {
  children: ReactNode
  /** Called when the user activates the button, including with the keyboard. */
  onClick?: MouseEventHandler<HTMLButtonElement>
}

export default function Button({ children, onClick }: ButtonProps) {
  return (
    <button type="button" className="ui-button" onClick={onClick}>
      {children}
    </button>
  )
}
