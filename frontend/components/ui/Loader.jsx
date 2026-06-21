/**
 * Loader
 * @param {"sm"|"md"|"lg"} size
 * @param {string} [label]
 */
export default function Loader({ size = "md", label = "Loading…" }) {
  const sizes = {
    sm: "h-4 w-4 border-2",
    md: "h-6 w-6 border-2",
    lg: "h-10 w-10 border-[3px]",
  };

  return (
    <div role="status" className="flex items-center gap-2 text-charcoal/70 dark:text-sand/70">
      <span
        className={`${sizes[size]} rounded-full border-forest/20 dark:border-sand/20 border-t-clay animate-spin`}
      />
      <span className="text-sm">{label}</span>
    </div>
  );
}
