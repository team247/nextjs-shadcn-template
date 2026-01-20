# Next.js Template

A clean Next.js template with TypeScript, Tailwind CSS, and shadcn/ui.

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint errors |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check code formatting |
| `npm run typecheck` | Run TypeScript type checking |

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (dynamic)/          # Client-side rendered routes
│   │   └── csr/page.tsx    # CSR demo page
│   ├── (static)/           # Server-side rendered routes
│   │   └── page.tsx        # SSR demo page (homepage)
│   ├── globals.css         # Global styles + CSS variables
│   └── layout.tsx          # Root layout with SEO metadata
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── header/             # Header component
│   ├── footer/             # Footer component
│   └── story-card/         # Hacker News story card
├── lib/
│   └── utils.ts            # Utilities (cn function)
├── services/
│   └── hackernews.ts       # Hacker News API service
├── types/
│   └── hackernews.ts       # TypeScript types
└── utils/
    └── api.ts              # Axios instance (example)
```

## Demo Pages

- `/` - **SSR** (Server Side Rendering) - Data fetched on server
- `/csr` - **CSR** (Client Side Rendering) - Data fetched in browser

Both pages display Hacker News top stories to demonstrate the difference between SSR and CSR.

## Documentation

- [Project Structure](./docs/project-structure.md)
- [shadcn/ui Setup](./docs/shadcn-setup.md)
- [Coding Conventions](./docs/coding-conventions.md)

## Features

- ✅ Next.js 14 with App Router
- ✅ TypeScript (strict mode)
- ✅ Tailwind CSS
- ✅ shadcn/ui components
- ✅ SEO metadata configuration
- ✅ Prettier + ESLint
- ✅ SSR and CSR examples

## Adding shadcn/ui Components

```bash
npx shadcn@latest add [component-name]
```

See [shadcn/ui Setup](./docs/shadcn-setup.md) for details.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
