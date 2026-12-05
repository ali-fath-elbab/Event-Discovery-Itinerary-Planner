import { MaterialIcon } from './Icon.jsx'

export default function FilterSelect({ id, label, icon, value, onChange, options }) {
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <MaterialIcon
        name={icon}
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-lg text-slate-600"
      />
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="appearance-none rounded-full border-0 bg-white py-2 pl-10 pr-9 text-sm font-semibold text-slate-900 shadow-sm"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <MaterialIcon
        name="expand_more"
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-lg text-slate-600"
      />
    </div>
  )
}
