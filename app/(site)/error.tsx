"use client";

import Link from "next/link";

export default function SiteDataError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return <main className="route-message-page" role="alert">
    <span className="eyebrow">DADOS&nbsp; / &nbsp;INDISPONÍVEIS</span>
    <h1>Não foi possível carregar os dados agora.</h1>
    <p>Confira a conexão com o serviço e tente novamente em instantes.</p>
    <div className="route-message-actions"><button className="button button-lime" onClick={retry} type="button">Tentar de novo&nbsp; &#8635;</button>
      <Link className="button button-outline" href="/">Voltar ao início</Link></div>
  </main>;
}
