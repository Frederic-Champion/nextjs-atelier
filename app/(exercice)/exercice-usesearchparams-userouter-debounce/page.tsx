import { Exercice } from "./useDebouncedCallback";

const MONTURES = [
  { id: 1, nom: "Wayfarer", marque: "Ray-Ban" },
  { id: 2, nom: "Clubmaster", marque: "Ray-Ban" },
  { id: 3, nom: "A5 Rond", marque: "Lunor" },
  { id: 4, nom: "Lindberg Air", marque: "Lindberg" },
];

export default async function ExerciceUsesearchparamsUserouterDebounce(props: {
  searchParams?: Promise<{ query?: string }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query ?? "";
  const visibles = MONTURES.filter((m) => m.marque.toLowerCase().includes(query.toLowerCase()));

  return (
    <main className="p-8">
      <Exercice />
      <ul className="mt-4">
        {visibles.map((m) => (
          <li key={m.id}>
            {m.nom} — {m.marque}
          </li>
        ))}
      </ul>
    </main>
  );
}
