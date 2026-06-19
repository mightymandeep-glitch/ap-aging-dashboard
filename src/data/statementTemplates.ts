import type { StatementTemplate } from '../types'

export const DEFAULT_TEMPLATES: StatementTemplate[] = [
  // Empathy
  {
    id: 'empathy-1',
    category: 'empathy',
    title: 'Acknowledge frustration',
    text: "I completely understand why this is frustrating, {{contactName}}. Dealing with an overdue invoice that's {{daysOverdue}} days past due is never fun, and I appreciate you taking the time to talk it through with me.",
    tags: ['frustration', 'rapport'],
  },
  {
    id: 'empathy-2',
    category: 'empathy',
    title: 'Validate the situation',
    text: "I hear you, and that's a completely fair concern about invoice {{invoiceNumber}}. Let's work through this together so we can get it resolved for {{vendorName}}.",
    tags: ['validate'],
  },
  {
    id: 'empathy-3',
    category: 'empathy',
    title: 'Thank them for patience',
    text: 'Thank you for staying on the line and for your patience, {{contactName}}. I know cash flow timing matters, and I want to make sure we get the ${{amount}} balance sorted out properly.',
    tags: ['patience', 'gratitude'],
  },
  {
    id: 'empathy-4',
    category: 'empathy',
    title: 'Recognize a busy contact',
    text: "I know you're juggling a lot today, so I'll keep this as quick as possible. I just want to make sure invoice {{invoiceNumber}} for ${{amount}} doesn't slip through the cracks.",
    tags: ['busy', 'respect-time'],
  },

  // Hold Procedure
  {
    id: 'hold-1',
    category: 'hold-procedure',
    title: 'Request permission to place on hold',
    text: 'Would it be alright if I placed you on a brief hold while I pull up the details for invoice {{invoiceNumber}}? It should only take a couple of minutes.',
    tags: ['request'],
  },
  {
    id: 'hold-2',
    category: 'hold-procedure',
    title: 'Confirm before holding',
    text: 'Thank you, {{contactName}}. I am going to place you on hold now to verify the payment status on account {{accountNumber}}. Please stay on the line and I will be right back.',
    tags: ['confirm'],
  },
  {
    id: 'hold-3',
    category: 'hold-procedure',
    title: 'Return from hold',
    text: "Thanks so much for holding, {{contactName}}. I appreciate your patience. I've confirmed the details on invoice {{invoiceNumber}}, so let's continue.",
    tags: ['return'],
  },
  {
    id: 'hold-4',
    category: 'hold-procedure',
    title: 'Extended hold check-in',
    text: "I'm sorry for the extra wait, {{contactName}} - I'm still pulling up the records for {{vendorName}}. Can I keep you on hold for another minute or two, or would you prefer I call you back at {{callbackDate}}?",
    tags: ['extended', 'check-in'],
  },

  // Payment Promise
  {
    id: 'promise-1',
    category: 'payment-promise',
    title: 'Confirm a payment commitment',
    text: 'So to confirm, {{contactName}}, you are planning to submit payment of ${{amount}} for invoice {{invoiceNumber}} by {{callbackDate}}. Is that correct?',
    tags: ['confirm'],
  },
  {
    id: 'promise-2',
    category: 'payment-promise',
    title: 'Document the commitment',
    text: "I've noted on the account that {{vendorName}} will be remitting ${{amount}} on or before {{callbackDate}} to cover invoice {{invoiceNumber}}. You'll receive a confirmation email shortly.",
    tags: ['document'],
  },
  {
    id: 'promise-3',
    category: 'payment-promise',
    title: 'Partial payment arrangement',
    text: 'Thank you for offering a partial payment. Just to confirm, we will receive ${{amount}} by {{callbackDate}}, with the remaining balance on invoice {{invoiceNumber}} to follow under a separate arrangement.',
    tags: ['partial', 'arrangement'],
  },
  {
    id: 'promise-4',
    category: 'payment-promise',
    title: 'Follow-up reminder',
    text: 'I will follow up with you on {{callbackDate}} to confirm that the ${{amount}} payment for invoice {{invoiceNumber}} has gone through. Does that work for you, {{contactName}}?',
    tags: ['follow-up'],
  },

  // Escalation
  {
    id: 'escalation-1',
    category: 'escalation',
    title: 'Offer to escalate',
    text: 'I want to make sure this gets resolved the right way. Would it be okay if I looped in {{supervisorName}}, who can help with the dispute on invoice {{invoiceNumber}}?',
    tags: ['offer'],
  },
  {
    id: 'escalation-2',
    category: 'escalation',
    title: 'Warm transfer',
    text: "I'm going to transfer you now to {{supervisorName}} on our team, who has more visibility into account {{accountNumber}}. I'll stay on the line to introduce you both.",
    tags: ['transfer'],
  },
  {
    id: 'escalation-3',
    category: 'escalation',
    title: 'Set expectations after escalation',
    text: 'Your case regarding invoice {{invoiceNumber}} has been escalated to {{supervisorName}}. You can expect a call back by {{callbackDate}} with an update.',
    tags: ['expectations'],
  },

  // Verification
  {
    id: 'verify-1',
    category: 'verification',
    title: 'Identity verification',
    text: 'Before we go further, can you confirm the company name and the last four digits of the account number on file so I can pull up {{vendorName}}\'s records?',
    tags: ['identity'],
  },
  {
    id: 'verify-2',
    category: 'verification',
    title: 'Confirm invoice details',
    text: "Just to make sure we're looking at the same thing, I have invoice {{invoiceNumber}} for ${{amount}}, originally due {{dueDate}}, and currently {{daysOverdue}} days past due. Does that match your records?",
    tags: ['confirm-details'],
  },
  {
    id: 'verify-3',
    category: 'verification',
    title: 'Confirm authorized contact',
    text: "Are you the authorized contact for accounts payable matters at {{vendorName}}, or should I be speaking with someone else regarding invoice {{invoiceNumber}}?",
    tags: ['authorized-contact'],
  },

  // Dispute Handling
  {
    id: 'dispute-1',
    category: 'dispute',
    title: 'Acknowledge a dispute',
    text: "I understand you believe invoice {{invoiceNumber}} is incorrect because of {{disputeReason}}. I'll document that and make sure it gets reviewed before any further collection steps.",
    tags: ['acknowledge'],
  },
  {
    id: 'dispute-2',
    category: 'dispute',
    title: 'Request supporting documentation',
    text: 'To help resolve the dispute on invoice {{invoiceNumber}} as quickly as possible, could you send over any documentation related to {{disputeReason}}? I will flag the account in the meantime.',
    tags: ['documentation'],
  },
  {
    id: 'dispute-3',
    category: 'dispute',
    title: 'Set dispute resolution timeline',
    text: "I've logged the dispute on invoice {{invoiceNumber}} regarding {{disputeReason}}. Our team will review it and get back to you by {{callbackDate}} with a resolution.",
    tags: ['timeline'],
  },

  // Closing
  {
    id: 'closing-1',
    category: 'closing',
    title: 'Summarize next steps',
    text: "To recap, {{contactName}}: invoice {{invoiceNumber}} for ${{amount}} will be paid by {{callbackDate}}. Is there anything else I can help clarify before we wrap up?",
    tags: ['summary'],
  },
  {
    id: 'closing-2',
    category: 'closing',
    title: 'Thank the contact',
    text: 'Thank you again for your time today, {{contactName}}, and for working with us to resolve invoice {{invoiceNumber}}. Have a great rest of your day.',
    tags: ['thanks'],
  },
  {
    id: 'closing-3',
    category: 'closing',
    title: 'Confirm follow-up channel',
    text: "I'll send a confirmation email with everything we discussed about invoice {{invoiceNumber}} and account {{accountNumber}}. Please reach back out if anything changes before {{callbackDate}}.",
    tags: ['follow-up'],
  },

  // Apology
  {
    id: 'apology-1',
    category: 'apology',
    title: 'Apologize for a billing error',
    text: "I'm sorry for the confusion on invoice {{invoiceNumber}} - that was an error on our end, and I want to make it right for {{vendorName}} as quickly as possible.",
    tags: ['billing-error'],
  },
  {
    id: 'apology-2',
    category: 'apology',
    title: 'Apologize for delay',
    text: 'I apologize for the delay in getting back to you about account {{accountNumber}}. That is not the experience we want for {{vendorName}}, and I appreciate your patience.',
    tags: ['delay'],
  },
  {
    id: 'apology-3',
    category: 'apology',
    title: 'Apologize for repeated contact',
    text: "I'm sorry you're hearing from us again about invoice {{invoiceNumber}}. I'll make a note on the account so we don't reach out unnecessarily before {{callbackDate}}.",
    tags: ['repeated-contact'],
  },
]
