/**
 * Button
 * @param {"primary"|"secondary"|"outline"} variant
 * @param {"sm"|"md"|"lg"} size
 * @param {boolean} disabled
 * @param {() => void} onClick
 * @param {React.ReactNode} children
 */
export default function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  onClick,
  children,
  type = "button",
}) {
  const base = "inline-flex items-center justify-center rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-clay hover:bg-clay-dark text-sand",
    secondary: "bg-forest hover:bg-forest-dark text-sand",
    outline: "border border-forest/30 dark:border-sand/30 text-forest dark:text-sand hover:bg-forest/5 dark:hover:bg-sand/10",
  };

  const sizes = {
    sm: "text-sm px-3 py-1.5",
    md: "text-sm px-4 py-2.5",
    lg: "text-base px-6 py-3",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${sizes[size]}`}
    >
      {children}
    </button>
  );
}
