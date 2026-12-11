const MONTURES = [
  { id: 1, nom: "Wayfarer", marque: "Ray-Ban" },
  { id: 2, nom: "Clubmaster", marque: "Ray-Ban" },
  { id: 3, nom: "A5 Rond", marque: "Lunor" },
  { id: 4, nom: "Lindberg Air", marque: "Lindberg" },
];

export default async function ExerciceSearchparamsServeur(props: { searchParams?: Promise<{ query?: string }> }) {
  const searchParams = await props.searchParams;
  console.log("1. objet :", searchParams);
  console.log("2. query :", searchParams?.query);
  const query = searchParams?.query ?? "";

  const visibles = query === "" ? MONTURES : MONTURES.filter((m) => m.marque === query);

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
