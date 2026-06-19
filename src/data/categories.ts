import type { CategoryMeta } from '../types'

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'empathy',
    label: 'Empathy',
    description: 'Acknowledge frustration and build rapport before getting into details.',
  },
  {
    id: 'hold-procedure',
    label: 'Hold Procedure',
    description: 'Properly request, confirm, and return from a hold.',
  },
  {
    id: 'payment-promise',
    label: 'Payment Promise',
    description: 'Confirm and document a commitment to pay.',
  },
  {
    id: 'escalation',
    label: 'Escalation',
    description: 'Transfer the call or loop in a supervisor.',
  },
  {
    id: 'verification',
    label: 'Verification',
    description: 'Confirm identity and account details before discussing the invoice.',
  },
  {
    id: 'dispute',
    label: 'Dispute Handling',
    description: 'Acknowledge and document a disputed invoice or charge.',
  },
  {
    id: 'closing',
    label: 'Closing',
    description: 'Wrap up the call and confirm next steps.',
  },
  {
    id: 'apology',
    label: 'Apology',
    description: 'Apologize for errors, delays, or a poor experience.',
  },
  {
    id: 'custom',
    label: 'Custom',
    description: 'Statements you have written and saved yourself.',
  },
]

export const CATEGORY_LABELS: Record<string, string> = CATEGORIES.reduce(
  (acc, c) => ({ ...acc, [c.id]: c.label }),
  {},
)
