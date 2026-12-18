"use client";

import Link from "next/link";

export default function StoryError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <main className="route-message-page" role="alert">
      <span className="eyebrow">FALHA&nbsp; / &nbsp;STORY</span>
      <h1>N&#227;o foi poss&#237;vel carregar esta tela.</h1>
      <p>O GitHub pode estar temporariamente indispon&#237;vel ou ter atingido o limite de requisi&#231;&#245;es. Tente novamente em instantes.</p>
      <div className="route-message-actions">
        <button className="button button-lime" onClick={retry} type="button">Tentar de novo&nbsp; &#8635;</button>
        <Link className="button button-outline" href="/">Voltar ao in&#237;cio</Link>
      </div>
    </main>
  );
}