import { ShareCard } from "@/components/share";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWrapped } from "@/lib/supabase";

export default async function SharePage({ params }: PageProps<"/[usuario]/compartilhar">) {
  const { usuario } = await params;
  const wrapped = await getWrapped(usuario);
  if (!wrapped) notFound();
  return <main className="share-page"><Link className="button button-outline share-back" href={`/${usuario}`}>&larr;&nbsp; Voltar ao Wrapped</Link><section className="share-standalone"><div><span className="eyebrow">COMPARTILHAR&nbsp; / &nbsp;{wrapped.year}</span><h1>Seu ano merece ser visto.</h1><p>Um resumo dos projetos e momentos que marcaram o GitHub de @{usuario}.</p><Link className="button button-lime" href={`/${usuario}`}>Copiar link&nbsp; &#8599;</Link></div><ShareCard username={usuario} data={wrapped.data} year={wrapped.year} /></section></main>;
}
