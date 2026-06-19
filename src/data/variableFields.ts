export interface VariableField {
  key: string
  label: string
  placeholder: string
  type?: 'text' | 'date'
}

export const VARIABLE_FIELDS: VariableField[] = [
  { key: 'contactName', label: 'Contact name', placeholder: 'Jordan Lee' },
  { key: 'vendorName', label: 'Vendor / company name', placeholder: 'Acme Supply Co.' },
  { key: 'accountNumber', label: 'Account number', placeholder: 'AC-10293' },
  { key: 'invoiceNumber', label: 'Invoice number', placeholder: 'INV-4471' },
  { key: 'amount', label: 'Amount due', placeholder: '4,250.00' },
  { key: 'dueDate', label: 'Original due date', placeholder: 'May 1, 2026', type: 'date' },
  { key: 'daysOverdue', label: 'Days overdue', placeholder: '45' },
  { key: 'callbackDate', label: 'Follow-up / callback date', placeholder: 'June 25, 2026', type: 'date' },
  { key: 'disputeReason', label: 'Dispute reason', placeholder: 'a missing credit memo' },
  { key: 'supervisorName', label: 'Supervisor name', placeholder: 'Taylor Morgan' },
  { key: 'repName', label: 'Your name', placeholder: 'Sam Rivera' },
]
