import { ShareCard } from "@/components/share";
import Link from "next/link";

export default async function SharePage({ params }: PageProps<"/[usuario]/compartilhar">) {
  const { usuario } = await params;
  return <main className="share-page"><Link className="button button-outline share-back" href={`/${usuario}`}>&larr;&nbsp; Voltar ao Wrapped</Link><section className="share-standalone"><div><span className="eyebrow">COMPARTILHAR&nbsp; / &nbsp;2026</span><h1>Seu ano merece ser visto.</h1><p>Um resumo dos projetos e momentos que marcaram o GitHub de @{usuario}.</p><Link className="button button-lime" href={`/${usuario}`}>Copiar link&nbsp; &#8599;</Link></div><ShareCard username={usuario} /></section></main>;
}
