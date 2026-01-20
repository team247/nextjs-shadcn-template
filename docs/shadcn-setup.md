# shadcn/ui Setup Guide

This project uses [shadcn/ui](https://ui.shadcn.com/) for UI components.

## Dependencies

- `tailwindcss` - CSS framework
- `class-variance-authority` - Component variants
- `clsx` - Conditional class names
- `tailwind-merge` - Tailwind class merging
- `tailwindcss-animate` - Animations

## Configuration Files

### `components.json`

shadcn/ui configuration:

```json
{
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.js",
    "css": "src/app/globals.css",
    "baseColor": "slate",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui"
  }
}
```

### `tailwind.config.js`

Tailwind configuration with shadcn/ui theme extensions.

### `src/lib/utils.ts`

The `cn()` utility for merging Tailwind classes:

```typescript
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * cn = "classnames" - Utility to merge Tailwind CSS classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

## Adding Components

```bash
npx shadcn@latest add [component-name]
```

Examples:
```bash
npx shadcn@latest add card
npx shadcn@latest add input
npx shadcn@latest add dialog
```

Components are added to `src/components/ui/`.

## Using Components

```tsx
import { Button } from "@/components/ui/button";

export function MyComponent() {
  return (
    <Button variant="outline" size="lg">
      Click me
    </Button>
  );
}
```

## Installed Components

- `Button` - Button with multiple variants

## Theming

Colors are defined as CSS variables in `src/app/globals.css`:

```css
:root {
  --primary: 222.2 47.4% 11.2%;
  --primary-foreground: 210 40% 98%;
  /* ... */
}

.dark {
  --primary: 210 40% 98%;
  --primary-foreground: 222.2 47.4% 11.2%;
  /* ... */
}
```

## Custom Components

Create components following shadcn/ui patterns:

```tsx
import { cn } from "@/lib/utils";

interface MyComponentProps {
  className?: string;
  children: React.ReactNode;
}

export function MyComponent({ className, children }: MyComponentProps) {
  return (
    <div className={cn("p-4 rounded-lg border", className)}>
      {children}
    </div>
  );
}
```

## Resources

- [shadcn/ui Documentation](https://ui.shadcn.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Radix UI Primitives](https://www.radix-ui.com/)
