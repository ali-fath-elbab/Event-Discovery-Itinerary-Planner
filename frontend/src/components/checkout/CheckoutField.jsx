import CheckoutError from './CheckoutError.jsx'

export default function CheckoutField({
  id,
  label,
  field,
  errors,
  options,
  type = 'text',
}) {
  const className =
    'w-full rounded-xl bg-surface-card px-4 py-2.5 text-text-primary outline-none focus:shadow-[0_0_0_2px_#ffc100]'

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-label-md text-label-md text-text-primary">
        {label}
      </label>
      {options ? (
        <select id={id} className={className} {...field(id)}>
          <option value="">Select an option</option>
          {options.map((option) => (
            <option value={option} key={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input id={id} type={type} className={className} {...field(id)} />
      )}
      <CheckoutError name={id} errors={errors} />
    </div>
  )
}
