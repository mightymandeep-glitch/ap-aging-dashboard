export type StatementCategory =
  | 'empathy'
  | 'hold-procedure'
  | 'payment-promise'
  | 'escalation'
  | 'verification'
  | 'dispute'
  | 'closing'
  | 'apology'
  | 'custom'

export interface CategoryMeta {
  id: StatementCategory
  label: string
  description: string
}

export interface StatementTemplate {
  id: string
  category: StatementCategory
  title: string
  text: string
  tags: string[]
  custom?: boolean
}

export type Variables = Record<string, string>
