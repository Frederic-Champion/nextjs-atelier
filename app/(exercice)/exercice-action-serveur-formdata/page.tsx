import { ajouterMonture } from "./action";

export default function ExerciceActionServeurFormdata() {
  return (
    <form action={ajouterMonture} className="flex gap-2 p-4">
      <input name="modele" placeholder="Modèle" className="border p-2" />
      <input type="number" name="prix" placeholder="Prix..." className="border p-2" />
      <button type="submit" className="border px-4">
        Ajouter
      </button>
    </form>
  );
}
