export default async function Confirmation(props: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ motif?: string }>;
}) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  return <p>✅ {params.id} archivée — motif : {searchParams.motif ?? "pas de motif"}</p>;
}