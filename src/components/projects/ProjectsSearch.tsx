import { useId } from 'react'
import './ProjectsSearch.css'

type ProjectsSearchProps = {
  value: string
  onChange: (value: string) => void
  label: string
  placeholder: string
}

export default function ProjectsSearch({
  value,
  onChange,
  label,
  placeholder,
}: ProjectsSearchProps) {
  const inputId = useId()

  return (
    <div className="projects-search" role="search">
      <label className="projects-search-label" htmlFor={inputId}>
        {label}
      </label>
      <div className="projects-search-box">
        <svg
          className="projects-search-icon"
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="9" cy="9" r="6" />
          <path d="M13.5 13.5L18 18" />
        </svg>
        <input
          className="projects-search-input"
          id={inputId}
          type="search"
          dir="auto"
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </div>
  )
}
