"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { MenuIcon } from "lucide-react"

import { navLinks } from "@/lib/nav"
import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon-lg"
            className="md:hidden"
            aria-label="Open navigation menu"
          />
        }
      >
        <MenuIcon />
      </SheetTrigger>

      <SheetContent side="right" className="max-w-xs gap-0 bg-card">
        <SheetHeader className="border-b border-border/60 px-5 py-4">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <Image
            src="/images/logo.png"
            alt="HireLoop"
            width={154}
            height={44}
            className="h-8 w-auto self-start"
          />
        </SheetHeader>

        <nav aria-label="Mobile" className="flex flex-col gap-1 px-3 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={close}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/70 transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-2 border-t border-border/60 p-4">
          <Link
            href="/sign-in"
            onClick={close}
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "h-10 text-brand-link hover:text-brand-link"
            )}
          >
            Sign In
          </Link>
          <Link
            href="/sign-up"
            onClick={close}
            className={cn(
              buttonVariants({ variant: "brand", size: "lg" }),
              "h-10 rounded-lg"
            )}
          >
            Get Started
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  )
}
