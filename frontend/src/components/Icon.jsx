export function MaterialIcon({ name, className = '' }) {
  return (
    <span className={`material-symbols-outlined ${className}`} aria-hidden="true">
      {name}
    </span>
  )
}

export function FaIcon({ name, style = 'solid', className = '' }) {
  return <i className={`fa-${style} fa-${name} ${className}`} aria-hidden="true"></i>
}
