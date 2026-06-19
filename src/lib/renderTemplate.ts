import type { Variables } from '../types'

const PLACEHOLDER_RE = /\{\{(\w+)\}\}/g

export function extractPlaceholders(text: string): string[] {
  const found = new Set<string>()
  for (const match of text.matchAll(PLACEHOLDER_RE)) {
    found.add(match[1])
  }
  return [...found]
}

export function renderTemplate(text: string, variables: Variables): string {
  return text.replace(PLACEHOLDER_RE, (_, key: string) => {
    const value = variables[key]?.trim()
    return value ? value : `[${key}]`
  })
}
