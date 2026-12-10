const MONTURES = [
  { id: 1, nom: "Wayfarer", marque: "Ray-Ban" },
  { id: 2, nom: "Clubmaster", marque: "Ray-Ban" },
  { id: 3, nom: "A5 Rond", marque: "Lunor" },
  { id: 4, nom: "Lindberg Air", marque: "Lindberg" },
];

export default async function ExerciceSearchparamsServeur(props: {
  searchParams?: Promise<{ query?: string }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query ?? "";

  // 🕳️ TROU : une seule ligne.
  // Si query est vide → toutes les montures.
  // Sinon → seulement celles dont la marque est égale à query.
  const visibles = /* … */;

  return (
    <main className="p-8">
      <h1 className="mb-4 text-xl font-bold">Recherche : « {query} »</h1>
      <ul>
        {visibles.map((m) => (
          <li key={m.id}>
            {m.nom} — {m.marque}
          </li>
        ))}
      </ul>
    </main>
  );
}