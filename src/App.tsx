import { useMemo, useState } from 'react'
import { VariablesPanel } from './components/VariablesPanel'
import { CategoryTabs } from './components/CategoryTabs'
import { SearchBar } from './components/SearchBar'
import { StatementCard } from './components/StatementCard'
import { AddStatementForm } from './components/AddStatementForm'
import { DEFAULT_TEMPLATES } from './data/statementTemplates'
import { useLocalStorage } from './hooks/useLocalStorage'
import type { StatementCategory, StatementTemplate, Variables } from './types'

function App() {
  const [variables, setVariables] = useLocalStorage<Variables>('statement-variables', {})
  const [customTemplates, setCustomTemplates] = useLocalStorage<StatementTemplate[]>(
    'statement-custom-templates',
    [],
  )
  const [activeCategory, setActiveCategory] = useState<StatementCategory | 'all'>('all')
  const [query, setQuery] = useState('')

  const allTemplates = useMemo(
    () => [...DEFAULT_TEMPLATES, ...customTemplates],
    [customTemplates],
  )

  const counts = useMemo(() => {
    const result: Record<string, number> = {}
    for (const template of allTemplates) {
      result[template.category] = (result[template.category] ?? 0) + 1
    }
    return result
  }, [allTemplates])

  const filteredTemplates = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return allTemplates.filter((template) => {
      const matchesCategory = activeCategory === 'all' || template.category === activeCategory
      if (!matchesCategory) return false
      if (!normalizedQuery) return true
      return (
        template.title.toLowerCase().includes(normalizedQuery) ||
        template.text.toLowerCase().includes(normalizedQuery) ||
        template.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
      )
    })
  }, [allTemplates, activeCategory, query])

  function handleVariableChange(key: string, value: string) {
    setVariables((prev) => ({ ...prev, [key]: value }))
  }

  function handleClearVariables() {
    setVariables({})
  }

  function handleAddTemplate(template: StatementTemplate) {
    setCustomTemplates((prev) => [...prev, template])
  }

  function handleDeleteTemplate(id: string) {
    setCustomTemplates((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-5">
          <h1 className="text-xl font-bold text-slate-900">Statement Generator</h1>
          <p className="text-sm text-slate-500">
            Fill in the call details once, then generate empathy, hold procedure, and other
            collections statements ready to copy and read.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr]">
          <aside className="lg:sticky lg:top-6 lg:self-start">
            <VariablesPanel
              variables={variables}
              onChange={handleVariableChange}
              onClear={handleClearVariables}
            />
          </aside>

          <div className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <SearchBar value={query} onChange={setQuery} />
              <AddStatementForm onAdd={handleAddTemplate} />
            </div>

            <CategoryTabs active={activeCategory} counts={counts} onSelect={setActiveCategory} />

            {filteredTemplates.length === 0 ? (
              <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-400">
                No statements match your search. Try a different keyword or category.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {filteredTemplates.map((template) => (
                  <StatementCard
                    key={template.id}
                    template={template}
                    variables={variables}
                    onDelete={template.custom ? handleDeleteTemplate : undefined}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
