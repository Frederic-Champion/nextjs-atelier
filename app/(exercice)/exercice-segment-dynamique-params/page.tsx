import Link from 'next/link';
import { MONTURES } from './donnees';

export default function ExerciceSegmentDynamiqueParams() {
  return (
    <ul className="p-4">
      {MONTURES.map((m) => (
        <li key={m.id}>
          <Link href={`/exercice-segment-dynamique-params/${m.id}`}>{m.modele}</Link>
        </li>
      ))}
    </ul>
  );
}