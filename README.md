# AP Aging Dashboard — Statement Generator

A web app for collections / accounts payable reps to quickly generate and
copy call statements (empathy, hold procedure, payment promise, escalation,
verification, dispute handling, closing, apology) without having to type
them from scratch on every call.

## How it works

1. Fill in the **Call details** panel once per call (contact name, vendor,
   invoice number, amount, days overdue, etc).
2. Browse statements by category or search by keyword/tag.
3. Each statement automatically fills in your call details. Hit **Copy** to
   put the rendered text on your clipboard.
4. Use **+ Add your own statement** to save custom statements (with the same
   `{{placeholder}}` syntax) under the **Custom** category. Custom statements
   and call details persist in the browser's local storage.

## Development

```bash
npm install
npm run dev      # start the dev server
npm run lint      # eslint
npm run build     # type-check + production build
```

Built with React, TypeScript, Vite, and Tailwind CSS.
