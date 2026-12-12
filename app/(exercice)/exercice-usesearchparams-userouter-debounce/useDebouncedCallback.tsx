"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

export function Exercice() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const gererSaisie = useDebouncedCallback((terme: string) => {
    console.log(`Recherche : ${terme}`);
    const params = new URLSearchParams(searchParams);
    if (terme) {
      params.set("query", terme);
    } else {
      params.delete("query");
    }
    replace(`${pathname}?${params.toString()}`);
  }, 300);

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
