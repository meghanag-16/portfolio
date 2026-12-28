export function TagList({ items, label }: { items: string[]; label: string }) {
  if (items.length === 0) return null;
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-soft">
          {item}
        </li>
      ))}
    </ul>
  );
}
