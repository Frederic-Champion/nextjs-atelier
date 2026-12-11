import Link from "next/link";

export default function LayoutExercices({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Link href="/dashboard">
        <button>← Accueil</button>
      </Link>
      {children}
    </>
  );
}
