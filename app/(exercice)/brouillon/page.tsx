export default function Brouillon() {
  return <div>Brouillone</div>
}

const ventes = [
  { modele: "Ultra", prix: 140 },
  { modele: "Extra-fin", prix: 210 },
  { modele: "Sport", prix: 95 },
];

const total = ventes.reduce((acc, a) => {
  return acc += a.prix
}, 0)
console.log(total); // résultat attendu : 445