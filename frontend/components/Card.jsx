export default function Card({ title, description, image, action }) {
  return (
    <div className="rounded-xl border border-forest/10 dark:border-sand/10 bg-white/40 dark:bg-white/5 overflow-hidden flex flex-col">
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt={title} className="h-40 w-full object-cover" />
      )}
      <div className="p-5 flex flex-col gap-2 flex-1">
        <h3 className="text-lg font-700 text-forest dark:text-sage">{title}</h3>
        <p className="text-sm text-charcoal/80 dark:text-sand/80 flex-1">{description}</p>
        {action && <div className="pt-2">{action}</div>}
      </div>
    </div>
  );
}
