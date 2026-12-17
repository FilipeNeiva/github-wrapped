import { ShareCard } from "@/components/share";
import Link from "next/link";

export default async function SharePage({ params }: PageProps<"/[usuario]/compartilhar">) {
  const { usuario } = await params;
  return <main className="site-shell share-page"><header className="site-header"><Link className="brand" href="/"><span className="brand-mark">&gt;_</span> gitwrapped</Link><span className="edition-pill"><i /> EDIÇÃO 2026</span></header><Link className="button button-outline share-back" href={`/${usuario}`}>?&nbsp; Voltar ao Wrapped</Link><section className="share-standalone"><div><span className="eyebrow">COMPARTILHAR&nbsp; / &nbsp;2026</span><h1>Seu ano merece ser visto.</h1><p>Um resumo dos projetos e momentos que marcaram o GitHub de @{usuario}.</p><Link className="button button-lime" href={`/${usuario}`}>Copiar link&nbsp; ?</Link></div><ShareCard username={usuario} /></section></main>;
}
