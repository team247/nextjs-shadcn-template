# Coding Conventions

Coding standards for this Next.js + TypeScript + Tailwind + shadcn/ui template.

## Defaults

- **Next.js**: App Router (`src/app`)
- **TypeScript**: `strict: true`
- **Styling**: Tailwind + shadcn/ui + `cn()` helper
- **Formatting**: Prettier
- **Linting**: ESLint
- **Path alias**: `@/*` → `src/*`

---

## Naming

### Files and Folders

- **kebab-case** for folders and files: `story-card/`, `hackernews.ts`
- **PascalCase** for React components (in code): `StoryCard`, `Header`

### Exports

- Prefer **named exports** for components and utilities
- **Exception**: `page.tsx`, `layout.tsx`, `error.tsx` (Next.js requires default exports)

### Booleans

Use prefixes: `is`, `has`, `can`, `should`

### Event Handlers

- Handler: `handleSubmit`
- Prop: `onSubmit`

---

## Project Structure

```
src/
├── app/                    # Next.js routes
├── components/
│   ├── ui/                 # shadcn/ui components (flat files)
│   └── <feature>/          # Custom components (folders with index.tsx)
├── lib/
│   └── utils.ts            # cn() utility
├── services/               # API clients
├── types/                  # TypeScript types
└── utils/                  # Utility functions
```

### shadcn/ui Rule

- Keep shadcn components in `components/ui/` (flat files like `button.tsx`)
- Custom components use folders: `components/header/index.tsx`

---

## Server vs Client Components

### Default: Server Components

- Use Server Components for pages and data fetching
- Add `"use client"` only when needed:
  - React state or effects
  - Browser APIs
  - Event handlers

### Keep `"use client"` at the Leaf

Avoid turning entire component trees into client components.

---

## Imports

Order:
1. External (React/Next first)
2. Internal (`@/...`)
3. Relative (`./...`)

Use `import type` for types:

```typescript
import type { HNStory } from "@/types/hackernews";
```

---

## Components

### Template

```tsx
import { cn } from "@/lib/utils";

interface ExampleProps {
  className?: string;
  children: React.ReactNode;
}

export function Example({ className, children }: ExampleProps) {
  return <div className={cn("p-4", className)}>{children}</div>;
}
```

### Props

- Use `interface` for component props
- Destructure props in function signature

---

## TypeScript

- Do not use `any`
- Use `unknown` for truly unknown input
- Explicitly type exported functions

---

## Data Fetching

### Server-Side (Preferred)

```typescript
// In Server Component
const data = await fetchTopStories(10);
```

### Client-Side

```typescript
"use client";

const [data, setData] = useState([]);
useEffect(() => {
  fetchData().then(setData);
}, []);
```

### Caching

Document cache behavior:
- Default: cached
- `{ cache: 'no-store' }` for dynamic
- `{ next: { revalidate: 60 } }` for ISR

---

## Styling

- Tailwind CSS first
- Always use `cn()` for class merging
- No inline styles unless necessary

```tsx
<div className={cn("p-4 rounded-lg", isActive && "bg-primary", className)}>
```

---

## Error Handling

- Don't swallow errors
- Use `error.tsx` for route-level errors
- Provide user-friendly messages

---

## Environment Variables

- Public: prefix with `NEXT_PUBLIC_`
- Server-only: no prefix

---

## Checklist

- [ ] `npm run lint` passes
- [ ] `npm run typecheck` passes
- [ ] No `"use client"` unless necessary
- [ ] Named exports used
- [ ] Proper TypeScript types
