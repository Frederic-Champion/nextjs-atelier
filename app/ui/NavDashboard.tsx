"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { nom: "Accueil", href: "/dashboard" },
  { nom: "Montures", href: "/dashboard/montures" },
  { nom: "Clients", href: "/dashboard/clients" },
];

export function NavDashboard() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-4 border border-blue-400">
      {LINKS.map((link) => (
        <Link
          className={clsx("hover:text-blue-300", { "text-red-500": pathname === link.href })}
          key={link.href}
          href={link.href}
        >
          {link.nom}
        </Link>
      ))}
    </nav>
  );
}
