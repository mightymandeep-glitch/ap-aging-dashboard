import { useState } from 'react'
import { CATEGORY_LABELS } from '../data/categories'
import type { StatementTemplate, Variables } from '../types'
import { renderTemplate } from '../lib/renderTemplate'

interface StatementCardProps {
  template: StatementTemplate
  variables: Variables
  onDelete?: (id: string) => void
}

export function StatementCard({ template, variables, onDelete }: StatementCardProps) {
  const [copied, setCopied] = useState(false)
  const rendered = renderTemplate(template.text, variables)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(rendered)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // clipboard API unavailable; silently ignore
    }
  }

  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-2 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-800">{template.title}</h3>
          <span className="text-xs text-slate-400">{CATEGORY_LABELS[template.category]}</span>
        </div>
        {onDelete && (
          <button
            type="button"
            onClick={() => onDelete(template.id)}
            className="text-xs font-medium text-slate-400 hover:text-red-500"
            aria-label="Delete statement"
          >
            Delete
          </button>
        )}
      </div>
      <p className="flex-1 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">{rendered}</p>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {template.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-500"
            >
              {tag}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
            copied
              ? 'bg-emerald-100 text-emerald-700'
              : 'bg-indigo-600 text-white hover:bg-indigo-500'
          }`}
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
    </article>
  )
}
