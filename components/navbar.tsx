import Image from "next/image"
import Link from "next/link"

import { navLinks } from "@/lib/nav"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { MobileNav } from "@/components/mobile-nav"

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full px-4 pt-4">
      <nav
        aria-label="Main"
        className="mx-auto flex h-[4.25rem] w-full max-w-7xl items-center justify-between gap-6 rounded-2xl border border-border/60 bg-card/80 px-5 shadow-lg shadow-black/10 backdrop-blur-xl sm:px-6"
      >
        <Link
          href="/"
          aria-label="HireLoop home"
          className="flex shrink-0 items-center rounded-md transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <Image
            src="/images/logo.png"
            alt="HireLoop"
            width={154}
            height={44}
            priority
            className="h-8 w-auto sm:h-9"
          />
        </Link>

        <div className="flex items-center gap-3 md:gap-8">
          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-foreground/65 transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-5 md:flex">
            <span aria-hidden className="h-6 w-px bg-border" />

            <Link
              href="/sign-in"
              className="rounded-lg px-3 py-2 text-sm font-medium text-brand-link transition-colors hover:text-brand-link/75 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              Sign In
            </Link>

            <Link
              href="/sign-up"
              className={cn(
                buttonVariants({ variant: "brand", size: "lg" }),
                "h-10 rounded-lg px-6 text-sm font-medium"
              )}
            >
              Get Started
            </Link>
          </div>

          <MobileNav />
        </div>
      </nav>
    </header>
  )
}
