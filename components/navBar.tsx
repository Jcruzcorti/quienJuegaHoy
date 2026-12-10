"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const links = [
  { href: "/hoy", label: "Hoy" },
  { href: "/manana", label: "Mañana" },
]

export function NavBar() {
  const pathname = usePathname()

  return (
    <header className="flex justify-end p-2 sm:p-4">
      <nav className="flex h-10 items-center gap-1 rounded-md border bg-background/55 p-1 shadow-md backdrop-blur-sm">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "flex items-center rounded-sm px-3 sm:px-4 py-1 text-sm sm:text-base font-medium outline-hidden select-none hover:bg-muted",
              pathname === link.href && "bg-muted"
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
