/**
 * Header Component
 * Site-wide navigation header with logo and nav links
 */

import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <Link className="mr-6 flex items-center space-x-2" href="/">
            <span className="font-bold">Next.js Template</span>
          </Link>
        </div>
        <nav className="flex items-center space-x-6 text-sm font-medium">
          <Link
            href="/"
            className="text-foreground/60 transition-colors hover:text-foreground/80"
          >
            SSR
          </Link>
          <Link
            href="/csr"
            className="text-foreground/60 transition-colors hover:text-foreground/80"
          >
            CSR
          </Link>
        </nav>
      </div>
    </header>
  );
}
