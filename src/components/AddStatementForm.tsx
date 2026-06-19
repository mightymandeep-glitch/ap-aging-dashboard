import { useState } from 'react'
import { CATEGORIES } from '../data/categories'
import type { StatementCategory, StatementTemplate } from '../types'

interface AddStatementFormProps {
  onAdd: (template: StatementTemplate) => void
}

export function AddStatementForm({ onAdd }: AddStatementFormProps) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [category, setCategory] = useState<StatementCategory>('custom')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim() || !text.trim()) return

    onAdd({
      id: `custom-${Date.now()}`,
      category,
      title: title.trim(),
      text: text.trim(),
      tags: [],
      custom: true,
    })
    setTitle('')
    setText('')
    setCategory('custom')
    setOpen(false)
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-md bg-white px-3 py-1.5 text-sm font-medium text-indigo-600 ring-1 ring-indigo-200 hover:bg-indigo-50"
      >
        + Add your own statement
      </button>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 shadow-sm"
    >
      <h3 className="mb-3 text-sm font-semibold text-slate-700">New statement</h3>
      <div className="space-y-3">
        <label className="block text-xs font-medium text-slate-500">
          Title
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Apology for system outage"
            className="mt-1 w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-sm focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
          />
        </label>
        <label className="block text-xs font-medium text-slate-500">
          Statement text
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Use {{contactName}}, {{invoiceNumber}}, {{amount}}, etc. as placeholders."
            rows={3}
            className="mt-1 w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-sm focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
          />
        </label>
        <label className="block text-xs font-medium text-slate-500">
          Category
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as StatementCategory)}
            className="mt-1 w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-sm focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
          >
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-4 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-500 hover:bg-slate-100"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-indigo-500"
        >
          Save statement
        </button>
      </div>
    </form>
  )
}
