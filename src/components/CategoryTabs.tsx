import { CATEGORIES } from '../data/categories'
import type { StatementCategory } from '../types'

interface CategoryTabsProps {
  active: StatementCategory | 'all'
  counts: Record<string, number>
  onSelect: (category: StatementCategory | 'all') => void
}

export function CategoryTabs({ active, counts, onSelect }: CategoryTabsProps) {
  const totalCount = Object.values(counts).reduce((sum, n) => sum + n, 0)

  return (
    <nav className="flex flex-wrap gap-2">
      <TabButton
        label="All"
        count={totalCount}
        isActive={active === 'all'}
        onClick={() => onSelect('all')}
      />
      {CATEGORIES.map((category) => (
        <TabButton
          key={category.id}
          label={category.label}
          count={counts[category.id] ?? 0}
          isActive={active === category.id}
          onClick={() => onSelect(category.id)}
        />
      ))}
    </nav>
  )
}

function TabButton({
  label,
  count,
  isActive,
  onClick,
}: {
  label: string
  count: number
  isActive: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
        isActive
          ? 'bg-indigo-600 text-white shadow-sm'
          : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
      }`}
    >
      {label}
      <span className={`ml-1.5 text-xs ${isActive ? 'text-indigo-100' : 'text-slate-400'}`}>
        {count}
      </span>
    </button>
  )
}
