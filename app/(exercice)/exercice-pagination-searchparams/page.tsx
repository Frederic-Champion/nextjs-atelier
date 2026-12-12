import { Pagination } from "./Pagination";

const MONTURES = [
  { id: 1, nom: "Wayfarer", marque: "Ray-Ban" },
  { id: 2, nom: "Clubmaster", marque: "Ray-Ban" },
  { id: 3, nom: "A5 Rond", marque: "Lunor" },
  { id: 4, nom: "Lindberg Air", marque: "Lindberg" },
  { id: 5, nom: "Aviator", marque: "Ray-Ban" },
  { id: 6, nom: "M5 Panto", marque: "Lunor" },
];
const PAR_PAGE = 2;

export default async function ExercicePaginationSearchparams(props: {
  searchParams?: Promise<{ page?: string }>;
}) {
  const searchParams = await props.searchParams;
  const page = Number(searchParams?.page) || 1; // absent → NaN → 1
  const totalPages = Math.ceil(MONTURES.length / PAR_PAGE);
  const debut = (page - 1) * PAR_PAGE;
  const visibles = MONTURES.slice(debut, debut + PAR_PAGE);

  return (
    <main className="p-8">
      <ul>
        {visibles.map((m) => (
          <li key={m.id}>
            {m.nom} — {m.marque}
          </li>
        ))}
      </ul>
      <Pagination totalPages={totalPages} />
    </main>
  );
}