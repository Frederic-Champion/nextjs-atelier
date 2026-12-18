/* Écrire — localStorage + JSON (notion ancienne)

Livrable : deux fonctions, à écrire où tu veux. Pas besoin de les brancher sur une page.

sauverPanier(panier: string[]) : range le tableau dans le localStorage sous la clé "panier".
lirePanier(): string[] : renvoie le tableau rangé, ou un tableau vide si rien n'est rangé.

*/

function sauverPanier(panier: string[]) {
  localStorage.setItem("panier",JSON.stringify(panier))
}

function lirePanier() {
  const data = localStorage.getItem('panier');
  if (!data) return [];
  return JSON.parse(data);
}

sauverPanier(["Clubmaster", "Aviator"]);
console.log(lirePanier()); // ["Clubmaster", "Aviator"]

localStorage.removeItem("panier");
console.log(lirePanier()); // []