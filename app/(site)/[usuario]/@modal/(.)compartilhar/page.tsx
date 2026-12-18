import { ShareDialog } from "@/components/share";
import { notFound } from "next/navigation";
import { getWrapped } from "@/lib/supabase";

export default async function InterceptedSharePage({ params }: PageProps<"/[usuario]/compartilhar">) {
  const { usuario } = await params;
  const wrapped = await getWrapped(usuario);
  if (!wrapped) notFound();
  return <ShareDialog username={usuario} data={wrapped.data} year={wrapped.year} />;
}
