"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { nom: "Accueil", href: "/dashboard" },
  { nom: "Brouillon", href: "/brouillon" },
  { nom: "exercice-searchparams-serveur", href: "/exercice-searchparams-serveur" },
  { nom: "exercice-usesearchparams-userouter-debounce", href: "/exercice-usesearchparams-userouter-debounce" },
  { nom: "exercice-pagination-searchparams", href: "/exercice-pagination-searchparams" },
  { nom: "exercice-action-serveur-formdata", href: "/exercice-action-serveur-formdata" },
  { nom: "exercice-segment-dynamique-params", href: "/exercice-segment-dynamique-params" },
  { nom: "exercice-bind-redirect-action-serveur", href: "/exercice-bind-redirect-action-serveur" },
];

export function NavDashboard() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-4 border border-blue-400">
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
