'use server';

export async function ajouterMonture(formData: FormData) {
  const modele = formData.get('modele');
  const prix = formData.get('prix')
  console.log('Modèle reçu :', modele, Number(prix));
}