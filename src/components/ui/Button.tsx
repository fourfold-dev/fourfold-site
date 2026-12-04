import type { ComponentProps } from 'react'
import './Button.css'

type ButtonProps = ComponentProps<'button'>

export default function Button({
  type = 'button',
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={className ? `ui-button ${className}` : 'ui-button'}
    />
  )
}
