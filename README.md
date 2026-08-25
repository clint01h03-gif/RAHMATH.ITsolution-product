# RAHMATH.IT Solution – Frontend Prototype (HTML + CSS + JS)

Beautiful, responsive **Business Management SaaS** prototype built with pure HTML, CSS & JavaScript.

## Features Included

- **Login / Register** page with tabs
- **Dashboard** with stats cards, sales chart, category chart, recent invoices & low-stock alerts
- **Customers** management table
- **Inventory** with stock status
- **Invoices** list + **Invoice Generator** form (add items, auto calculate tax 18%)
- **Payments** tracking
- **Sales Analytics** with monthly chart + top lists
- **AI Assistant** (mock chat – ready for Grok/OpenAI later)
- **Settings** page
- **Dark / Light mode** (persisted)
- Fully **responsive** (mobile sidebar)
- Role display (Admin / Staff)

## How to Run

1. Open the folder in any browser or use a local server:

```bash
# Option 1 – just open
open index.html          # or double-click

# Option 2 – local server (recommended)
npx serve .
# or
python -m http.server 3000
```

2. Go to `index.html` → Login (any email + password works) → Dashboard

## Folder Structure

```
rahmath-it-prototype/
├── index.html          → Login / Register
├── dashboard.html      → Main application
├── css/
│   └── style.css
├── js/
│   ├── auth.js
│   └── app.js
├── assets/             → (put logo here later)
└── README.md
```

## Next Steps (when you want)

- Convert to Next.js 15 + Tailwind + shadcn/ui
- Add real backend (Prisma + PostgreSQL)
- Connect real AI (xAI Grok API)
- PDF generation, Excel export, Auth, AWS deployment

---

**RAHMATH.IT Solution** – AI-Powered Business Management
