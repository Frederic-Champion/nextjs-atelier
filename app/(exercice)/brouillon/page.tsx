const VERRES = [
  { nom: "Ultra", traitement: "antireflet" },
  { nom: "Extra-fin", traitement: "lumiere-bleue" },
  { nom: "Confort", traitement: "antireflet" },
];

export default async function Brouillon(props: { searchParams?: Promise<{ traitement?: string }> }) {
  const searchParams = await props.searchParams;
  const traitement = searchParams?.traitement
  console.log(traitement)

  const verres = traitement ? VERRES.filter((v) => v.traitement === traitement) : VERRES;

  return (
    <div>
      {verres.map((v) => (
        <li key={v.nom}>{v.nom} - {v.traitement}</li>
      ))}
    </div>
  );
}
