import { VARIABLE_FIELDS } from '../data/variableFields'
import type { Variables } from '../types'

interface VariablesPanelProps {
  variables: Variables
  onChange: (key: string, value: string) => void
  onClear: () => void
}

export function VariablesPanel({ variables, onChange, onClear }: VariablesPanelProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-700">Call details</h2>
        <button
          type="button"
          onClick={onClear}
          className="text-xs font-medium text-slate-400 hover:text-slate-600"
        >
          Clear all
        </button>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {VARIABLE_FIELDS.map((field) => (
          <label key={field.key} className="block text-xs font-medium text-slate-500">
            {field.label}
            <input
              type="text"
              value={variables[field.key] ?? ''}
              placeholder={field.placeholder}
              onChange={(e) => onChange(field.key, e.target.value)}
              className="mt-1 w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-sm text-slate-800 placeholder:text-slate-300 focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
            />
          </label>
        ))}
      </div>
    </section>
  )
}
