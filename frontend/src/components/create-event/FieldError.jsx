export default function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p id={id} role="alert" className="mt-1 text-xs font-semibold text-red-700">
      {message}
    </p>
  )
}
