'use client'

import { memo, useCallback, useState } from "react";

export default function Brouillon() {
  return <div><Panier /></div>
}

const BoutonVider = memo(function BoutonVider({ onVider }: { onVider: () => void }) {
  console.log("rendu BoutonVider");
  return <button onClick={onVider}>Vider</button>;
});

function Panier() {
  const [quantite, setQuantite] = useState(0);
  const vider = useCallback(() => setQuantite(0), [])

  return (
    <>
      <p>{quantite}</p>
      <button onClick={() => setQuantite((q) => q + 1)}>+1</button>
      <BoutonVider onVider={vider} />
    </>
  );
}