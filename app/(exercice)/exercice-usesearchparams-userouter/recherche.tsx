"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function Recherche() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  function gererSaisie(terme: string) {
    const params = new URLSearchParams(searchParams);

    if (terme) {
      params.set("query", terme);
    } else {
      params.delete("query");
    }
    replace(`${pathname}?${params.toString()}`);
  }

  return (
    <input
    aria-label="Rechercher une marque"
    className="rounded-lg border px-2 py-1"
    placeholder="Marque…"
    defaultValue={searchParams.get("query") ?? ""}
    onChange={(e) => gererSaisie(e.target.value)}
    />
  );
}