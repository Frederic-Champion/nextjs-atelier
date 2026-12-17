const MONTURES = [
  { id: "RB-2140", marque: "Ray-Ban", prix: 140 },
  { id: "OK-55", marque: "Oakley", prix: 160 },
];

// Next.js appelle cette fonction pour chaque requête GET vers /api/exercice-route-handlet-get
export async function GET(request: Request) {
  // new URL(…) découpe l'adresse complète en morceaux ;
  // .searchParams est un URLSearchParams, celui que tu connais déjà
  const marque = new URL(request.url).searchParams.get("marque");

  if (!marque) {
    return Response.json(MONTURES);
  }

  const resultat = MONTURES.filter((m) => m.marque === marque);

  if (resultat.length === 0) {
    return Response.json({
      erreur: "marque inconnue",
      status: "404"
    });
  }

  // 🕳️ TROU : si resultat est vide → répondre { erreur: "Marque inconnue" } avec le code 404

  return Response.json(resultat);
}
