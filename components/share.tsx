import Link from "next/link";

export function ShareCard({ username }: { username: string }) {
  const name = username.split(/[._-]/).map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(" ");
  return <div className="share-card"><div className="share-card-head"><span>&gt;_ &nbsp; GITWRAPPED</span><span>EDIÇÃO 2026</span></div><h2>{name}</h2><p>@{username}</p><div className="share-stats"><span><strong>48</strong><small>REPOSITÓRIOS</small></span><span><strong>1.280</strong><small>SEGUIDORES</small></span><span><strong>3.742</strong><small>ESTRELAS</small></span></div><dl><div><dt>LINGUAGEM Nº 1</dt><dd>TypeScript</dd></div><div><dt>REPOSITÓRIO DESTAQUE</dt><dd>codigo-aberto</dd></div><div><dt>PICO NOS ÚLTIMOS 30 DIAS</dt><dd>Qua · 18:00–23:59 UTC</dd></div></dl><div className="share-card-foot">2026&nbsp; / &nbsp;EM CÓDIGO</div></div>;
}

export function ShareDialog({ username }: { username: string }) {
  return <div className="modal-backdrop"><section className="share-dialog" role="dialog" aria-modal="true" aria-labelledby="share-title"><div className="modal-top"><span className="mono-note">COMPARTILHAR WRAPPED</span><Link className="modal-close" href={`/${username}`} aria-label="Fechar">×</Link></div><h1 id="share-title">Seu ano merece ser visto.</h1><p>Compartilhe o resumo da retrospectiva de @{username}.</p><ShareCard username={username} /><div className="share-dialog-actions"><Link className="button button-lime" href={`/${username}`}>Copiar link&nbsp; ↗</Link><Link className="button button-outline" href={`/${username}`}>Voltar ao Wrapped</Link></div></section></div>;
}
