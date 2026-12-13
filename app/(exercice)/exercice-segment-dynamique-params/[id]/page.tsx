import { MONTURES } from '../donnees';

export default async function Page(props: { params: Promise<{id: string}>}) {
  const params = await props.params;
  console.log(params)

  const monture = MONTURES.find((m) => m.id === params.id);

  if (!monture) return <p className="p-4">Monture introuvable</p>;

  return <p className="p-4">{monture.modele} — {monture.prix} €</p>;
}