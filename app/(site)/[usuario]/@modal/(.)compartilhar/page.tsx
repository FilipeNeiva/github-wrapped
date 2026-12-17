import { ShareDialog } from "@/components/share";

export default async function InterceptedSharePage({ params }: PageProps<"/[usuario]/compartilhar">) {
  const { usuario } = await params;
  return <ShareDialog username={usuario} />;
}
