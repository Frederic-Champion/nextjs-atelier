"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

export function Pagination({ totalPages }: { totalPages: number }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;

  function creerUrlPage(numero: number) {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(numero));
    console.log(params.toString())
    return `${pathname}?${params.toString()}`
  }

  return (
    <nav className="mt-4 flex items-center gap-4">
      {page > 1 ? (
        <Link href={creerUrlPage(page - 1)}>← Précédente</Link>
      ) : (
        <span className="opacity-40">← Précédente</span>
      )}
      <span>
        Page {page} / {totalPages}
      </span>
      {page < totalPages ? (
        <Link href={creerUrlPage(page + 1)}>Suivante →</Link>
      ) : (
        <span className="opacity-40">Suivante →</span>
      )}
    </nav>
  );
}