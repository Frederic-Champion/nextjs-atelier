import { archiverMonture,} from "./action";

// Pour visualiser l'exercice sur local host :
// Ajouter un id: string à la fin de l'URL, par ex :
// localhost:3000/exercice-bind-action-serveur/RB-2140  (ici: "RB-2140")

export default async function Page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const archiverAvecId = archiverMonture.bind(null, params.id);

  return (
    <form action={archiverAvecId}>
      <input name="motif" placeholder="Motif" />
      <button>Archiver {params.id}</button>
    </form>
  );
}