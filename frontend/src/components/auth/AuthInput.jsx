
export default function AuthInput({
  label,
  id,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  icon,
  trailing,
  error,
  name
}) {
  return (
    <div>

      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-slate-800"
      >
        {label}
      </label>

      <div className={`flex items-center gap-3 rounded-full bg-slate-100 px-4 py-3 lg:py-2 transition-colors ${
        error
          ? "ring-2 ring-red-400"
          : "focus-within:ring-2 focus-within:ring-amber-400"
      }`}>

        {icon}

        <input
          type={type}
          id={id}
          name={name || id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
          aria-invalid={Boolean(error)}
          className="w-full min-w-0 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
        />

        {trailing}

      </div>

      {error && (
        <p className="mt-2 text-xs text-red-600">
          {error}
        </p>
      )}

    </div>
  )
}
