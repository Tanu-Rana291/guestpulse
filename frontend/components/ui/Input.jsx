/**
 * Input
 * @param {string} label
 * @param {string} placeholder
 * @param {string} type
 * @param {string} value
 * @param {(e: React.ChangeEvent) => void} onChange
 * @param {string} [error]
 */
export default function Input({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  error,
  id,
}) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-charcoal dark:text-sand">
          {label}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        aria-invalid={!!error}
        className={`rounded-lg border px-3 py-2 text-sm bg-white/60 dark:bg-white/5 text-charcoal dark:text-sand placeholder:text-charcoal/40 dark:placeholder:text-sand/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-clay ${
          error ? "border-negative" : "border-forest/20 dark:border-sand/20"
        }`}
      />
      {error && <p className="text-xs text-negative">{error}</p>}
    </div>
  );
}
