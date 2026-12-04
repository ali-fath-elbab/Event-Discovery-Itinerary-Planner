
export default function RegisterInput({
  label,
  id,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  autoComplete,
  minLength,
  maxLength,
  hint,
  error,
  labelRight,
  inputMode
}) {
  return (
    <div>

      <div className="mb-2 flex items-center justify-between gap-3">

        <label htmlFor={id} className="block text-sm font-semibold lg:text-base">
          {label}
        </label>

        {labelRight}

      </div>

      <input
        type={type}
        id={id}
        name={name || id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        minLength={minLength}
        maxLength={maxLength}
        inputMode={inputMode}
        required
        aria-invalid={Boolean(error)}
        className={`w-full rounded-full bg-slate-100 px-5 py-3 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-amber-400 lg:py-2.5 lg:text-base ${
          error ? "ring-2 ring-red-400" : ""
        }`}
      />

      {hint && (
        <p className="mt-2 text-xs leading-5 text-slate-500 lg:text-sm">
          {hint}
        </p>
      )}

      {error && (
        <p className="mt-2 text-xs leading-5 text-red-600">
          {error}
        </p>
      )}

    </div>
  )
}
