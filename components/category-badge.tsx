import { cn } from '@/lib/utils'
import type { Category } from '@/lib/types'

interface Props {
  category: Pick<Category, 'name' | 'color'>
  className?: string
}

export function CategoryBadge({ category, className }: Props) {
  return (
    <span
      className={cn(
        'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium',
        className,
      )}
      style={
        category.color
          ? {
              backgroundColor: `${category.color}20`,
              color: category.color,
            }
          : undefined
      }
    >
      {category.name}
    </span>
  )
}
