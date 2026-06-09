interface Props {
  category: string
}

const styles: Record<string, string> = {
  Food: 'bg-orange-100 text-orange-700',
  Travel: 'bg-blue-100 text-blue-700',
  Grocery: 'bg-green-100 text-green-700',
  Investment: 'bg-purple-100 text-purple-700',
}

export function CategoryBadge({ category }: Props) {
  return (
    <div
      className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${styles[category] || 'bg-muted text-foreground'}`}
    >
      {category}
    </div>
  )
}