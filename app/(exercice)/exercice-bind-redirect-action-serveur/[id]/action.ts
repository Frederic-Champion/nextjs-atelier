'use server';

import { redirect } from "next/navigation";

export async function archiverMonture(id: string, formData: FormData) {
  const motif = formData.get('motif');
  console.log(`Monture ${id} archivée, motif : ${motif}`);

  redirect(`/exercice-bind-redirect-action-serveur/${id}/confirmation?${motif && `motif=${motif}`}`)
}