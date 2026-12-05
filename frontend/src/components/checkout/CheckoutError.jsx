export default function CheckoutError({ name, errors }) {
  if (!errors[name]) return null

  return (
    <p id={name + '-error'} className="mt-1 text-sm text-red-700">
      {errors[name]}
    </p>
  )
}
