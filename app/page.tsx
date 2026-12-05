import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-1 flex-col items-center justify-between bg-white px-16 py-32 dark:bg-black">
        <div className="flex w-full max-w-3xl flex-1 flex-col items-center gap-8">
          <h1>{"NextJS"}</h1>
          <h2>{"Atelier de Pratique"}</h2>
          <p>{"Ce projet est entièrement réservé à l'apprentissage et la pratique de React NextJS, nous y retrouverons plusieurs liens vers différents exercices"}</p>
        </div>
        <Link className="ring-2 ring-white py-2 px-4 rounded-full hover:bg-white/20" href="/dashboard">Lien vers Tableau de bord</Link>
      </main>
    </div>
  );
}
