# Project Structure

This document describes the file structure of the Next.js template project.

## Overview

```
src/
├── app/                    # Next.js App Router
├── components/             # React components
│   └── ui/                 # shadcn/ui components
├── lib/                    # Library utilities
├── services/               # API services
├── types/                  # TypeScript types
└── utils/                  # Utility functions
```

## Directory Details

### `/src/app/`

Next.js App Router directory with route groups.

```
app/
├── (dynamic)/              # Client-side rendered routes
│   ├── layout.tsx          # Layout for CSR routes
│   └── csr/
│       └── page.tsx        # CSR demo page at /csr
├── (static)/               # Server-side rendered routes
│   ├── layout.tsx          # Layout for SSR routes
│   └── page.tsx            # SSR demo page at /
├── globals.css             # Global CSS + Tailwind + shadcn variables
└── layout.tsx              # Root layout with SEO metadata
```

**Route Groups:**
- `(static)` - Server-side rendered pages (SSR)
- `(dynamic)` - Client-side rendered pages (CSR)

Route groups don't affect the URL path. They're used for organizing routes by rendering strategy.

### `/src/components/`

React components organized by feature.

```
components/
├── ui/                     # shadcn/ui components
│   └── button.tsx          # Button component
├── header/                 # Site header
│   └── index.tsx
├── footer/                 # Site footer
│   └── index.tsx
└── story-card/             # Hacker News story card
    └── index.tsx
```

**Conventions:**
- `ui/` - shadcn/ui components (flat files, e.g., `button.tsx`)
- Other components - folders with `index.tsx` (e.g., `header/index.tsx`)
- Use Tailwind CSS for styling
- Use `cn()` utility from `@/lib/utils` for class merging
- Prefer named exports

### `/src/lib/`

Library utilities.

```
lib/
└── utils.ts               # cn() function for Tailwind class merging
```

This is the shadcn/ui standard location for the `cn()` utility.

### `/src/services/`

API service functions.

```
services/
└── hackernews.ts          # Hacker News API client
```

**Example:**
```typescript
export async function fetchTopStories(limit: number): Promise<HNStory[]> {
  // ...
}
```

### `/src/types/`

TypeScript type definitions.

```
types/
└── hackernews.ts          # Hacker News API types
```

### `/src/utils/`

Utility functions and configurations.

```
utils/
└── api.ts                 # Axios instance example
```

## File Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Folders | kebab-case | `story-card/` |
| Components | PascalCase (in code) | `export function StoryCard()` |
| Component files | `index.tsx` in folders | `story-card/index.tsx` |
| shadcn/ui | flat files | `ui/button.tsx` |
| Utilities | kebab-case | `site-config.ts` |
| Types | kebab-case | `hackernews.ts` |

## Import Paths

The project uses TypeScript path aliases:

- `@/` → `src/`

```typescript
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { fetchTopStories } from "@/services/hackernews";
```

## Adding New Files

1. **Components**: Create folder in `components/` with `index.tsx`
2. **shadcn/ui**: Run `npx shadcn@latest add [name]` → goes to `components/ui/`
3. **Services**: Add file in `services/`
4. **Types**: Add file in `types/`
5. **Utilities**: Add file in `utils/`
